#!/usr/bin/env python3
"""Safe, idempotent reconciliation of MEMORY tasks with linked GitHub PRs."""
import json, os, re, subprocess, sys, urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TASKS, BOARD = ROOT / "tasks.json", ROOT / "KANBAN.md"
ARCHIVE, STATUS = ROOT / "archive/tasks-archive.json", ROOT / "sync-status.json"
DASHBOARD = ROOT / "dashboard-data.json"
API = os.getenv("GITHUB_API_URL", "https://api.github.com").rstrip("/")
TOKEN = os.getenv("GITHUB_TOKEN", "")
BOARD_REPO = os.getenv("GITHUB_REPOSITORY", "johnthecool280/Memory-")
APP_REPO = "johnthecool280/Mp3"
SECTIONS = [("backlog","Backlog"),("todo","To Do"),("in_progress","In Progress"),("review","Review"),("integration","Integration"),("final_testing","Final Testing"),("failed","Failed — Return to Project Manager"),("blocked","Blocked"),("done","Done")]

def now():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00","Z")

def api(path, method="GET", payload=None):
    url = path if path.startswith("http") else API + path
    data = None if payload is None else json.dumps(payload).encode()
    headers = {"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}
    if TOKEN: headers["Authorization"] = "Bearer " + TOKEN
    if data is not None: headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode()) if r.status != 204 else {}

def pr_ref(url):
    m = re.match(r"https://github\.com/([^/]+/[^/]+)/pull/(\d+)(?:$|[/?#])", str(url or ""))
    return (m.group(1), int(m.group(2))) if m else None

def passed(t):
    f = t.get("final_test")
    return isinstance(f,dict) and f.get("result") == "PASS" and bool(f.get("report"))

def run_summary(r):
    if not r: return None
    return {k:r.get(src) for k,src in (("name","name"),("status","status"),("conclusion","conclusion"),("created_at","created_at"),("updated_at","updated_at"),("url","html_url"),("sha","head_sha"))}

def kanban(old, tasks, archived_count):
    lines=old.splitlines(); intro=[]
    for line in lines:
        if line.startswith("## "): break
        intro.append(line)
    notes={k:[] for k,_ in SECTIONS}; old_lines={}; current=None
    for line in lines:
        m=re.match(r"^## (.+?)\s*$",line)
        if m:
            current=next((k for k,label in SECTIONS if label==m.group(1)),None); continue
        if current is None: continue
        m=re.search(r"\*\*(MEM-\d+)\s+—",line)
        if m: old_lines[m.group(1)]=line
        elif line.strip() and not line.strip().startswith("_No "): notes[current].append(line)
    groups={k:[] for k,_ in SECTIONS}
    for t in tasks:
        k=t.get("status","backlog")
        if k not in groups: k="blocked"
        line=old_lines.get(t["id"],f'- [ ] **{t["id"]} — {t["title"]}** — {t.get("owner","Unassigned")} · {str(t.get("priority","normal")).title()}')
        groups[k].append(line)
    while intro and not intro[-1].strip(): intro.pop()
    out=intro+[""]
    for k,label in SECTIONS:
        out += ["## "+label] + notes[k]
        if groups[k]: out += groups[k]
        elif k=="done": out += [f"_No completed tasks in the active board. {archived_count} historical task(s) are retained in [archive/tasks-archive.json](archive/tasks-archive.json)._"]
        elif not notes[k]: out += ["_No tasks currently in this stage._"]
        out += [""]
    out += ["## Working rules","- Update tasks.json and this board together.","- Use GitHub Issues for task discussion, ownership notes, and handoffs.","- Use pull requests for proposed repository changes; link the PR from the task.","- Do not mark a task Done if it requires Final Testing without a linked PASS report.","- AI roles are a coordination model, not proof that separate agents are running."]
    return "\n".join(out).rstrip()+"\n"

def sync(validate=False):
    checked=now(); data=json.loads(TASKS.read_text()); tasks=data.get("tasks",[])
    archive_data=json.loads(ARCHIVE.read_text()) if ARCHIVE.exists() else {"schema_version":"1.0","archived_tasks":[]}
    archived=archive_data.setdefault("archived_tasks",[])
    archived_before=len(archived)
    # Complete all required reads before making any changes.
    prs={}
    for t in tasks:
        ref=pr_ref(t.get("pull_request_url"))
        if ref: prs[t["id"]]=api(f"/repos/{ref[0]}/pulls/{ref[1]}")
    sources={}
    dashboard_repositories={}
    for repo in (BOARD_REPO,APP_REPO):
        commits=api(f"/repos/{repo}/commits?per_page=30")
        runs=api(f"/repos/{repo}/actions/runs?per_page=30").get("workflow_runs",[])
        if not commits: raise RuntimeError("No commit data returned for "+repo)
        checks=[r for r in runs if any(x in (r.get("name","")+" "+r.get("path","")).lower() for x in ("validate","test"))]
        deploys=[r for r in runs if any(x in (r.get("name","")+" "+r.get("path","")).lower() for x in ("deploy","pages"))]
        c=next((x for x in commits if not str(x.get("commit",{}).get("message","")).startswith(("chore: sync dashboard with GitHub activity","chore: report degraded GitHub sync"))),commits[0]); cm=c.get("commit",{})
        sources[repo]={"latest_commit":{"sha":c.get("sha"),"url":c.get("html_url"),"timestamp":cm.get("committer",{}).get("date") or cm.get("author",{}).get("date")},"latest_check":run_summary(checks[0] if checks else None),"latest_deployment":run_summary(deploys[0] if deploys else None)}
        dashboard_repositories[repo]={
            "commits":[{"sha":x.get("sha"),"html_url":x.get("html_url"),"commit":{"message":x.get("commit",{}).get("message",""),"author":x.get("commit",{}).get("author",{}),"committer":x.get("commit",{}).get("committer",{})}} for x in commits[:4]],
            "workflow_runs":[{"name":x.get("name"),"display_title":x.get("display_title"),"event":x.get("event"),"status":x.get("status"),"conclusion":x.get("conclusion"),"created_at":x.get("created_at"),"updated_at":x.get("updated_at"),"html_url":x.get("html_url"),"head_sha":x.get("head_sha"),"path":x.get("path")} for x in runs[:5]]
        }
    # Read dashboard extras once per sync with the workflow's short-lived token.
    open_issues=api(f"/repos/{BOARD_REPO}/issues?state=open&per_page=50&sort=updated")
    open_prs=api(f"/repos/{BOARD_REPO}/pulls?state=open&per_page=50&sort=updated")
    dashboard_snapshot={
        "generated_at":checked,
        "stale_after_minutes":30,
        "issues":[{"number":x.get("number"),"title":x.get("title"),"html_url":x.get("html_url"),"updated_at":x.get("updated_at")} for x in open_issues if not x.get("pull_request")],
        "pull_requests":[{"number":x.get("number"),"title":x.get("title"),"html_url":x.get("html_url"),"updated_at":x.get("updated_at"),"head":{"ref":(x.get("head") or {}).get("ref","")},"draft":bool(x.get("draft"))} for x in open_prs],
        "repositories":dashboard_repositories
    }
    kept=[]; close=[]; changes=[]
    for t in tasks:
        pr=prs.get(t["id"])
        if pr:
            state="merged" if pr.get("merged") else ("closed_unmerged" if pr.get("state")=="closed" else "open")
            previous=t.get("github_pr_state"); t["github_pr_state"]=state; t["github_pr_updated_at"]=pr.get("updated_at")
            if pr.get("merged_at"): t["github_pr_merged_at"]=pr["merged_at"]
            if pr.get("merge_commit_sha"): t["github_merge_commit"]=pr["merge_commit_sha"]
            if state=="merged" and t.get("status") not in ("failed","blocked"):
                if t.get("requires_final_test") and not passed(t):
                    if t.get("status")!="final_testing":
                        t["status"]="final_testing"; changes.append(t["id"]+": merged PR → Final Testing; PASS still required")
                else:
                    t["status"]="done"; changes.append(t["id"]+": completion gate satisfied")
            elif state=="closed_unmerged" and previous!="closed_unmerged":
                t["work_note"]=(str(t.get("work_note","")).strip()+f" GitHub sync: linked PR closed without merge ({checked}); task status unchanged.").strip()
        if t.get("status")=="done" and (not t.get("requires_final_test") or passed(t)):
            t["archived_at"]=checked; t["archive_reason"]="Completion gate satisfied; moved out of active dashboard by GitHub sync."
            archived.append(t); changes.append(t["id"]+": archived from active board")
            if t.get("issue_number"): close.append((t["issue_number"],t["id"]))
        else: kept.append(t)
    data["tasks"]=kept; archive_data["archived_tasks"]=archived
    if len(archived)!=archived_before: archive_data["updated_at"]=checked
    TASKS.write_text(json.dumps(data,indent=2,ensure_ascii=False)+"\n")
    ARCHIVE.parent.mkdir(parents=True,exist_ok=True); ARCHIVE.write_text(json.dumps(archive_data,indent=2,ensure_ascii=False)+"\n")
    BOARD.write_text(kanban(BOARD.read_text(),kept,len(archived)))
    # Validate the generated task/board files before closing any linked GitHub issues.
    if validate: subprocess.run([sys.executable,str(ROOT/"scripts"/"validate_tasks.py")],check=True)
    issue_updates=[]
    for number,tid in close:
        issue=api(f"/repos/{BOARD_REPO}/issues/{number}")
        if issue.get("state")=="open":
            api(f"/repos/{BOARD_REPO}/issues/{number}",method="PATCH",payload={"state":"closed","state_reason":"completed"})
            action="closed"
        else: action="already_closed"
        issue_updates.append({"number":number,"task_id":tid,"action":action})
    result={"status":"success","checked_at":checked,"cadence_minutes":15,"active_task_count":len(kept),"archived_task_count":len(archived),"changes":changes,"issue_updates":issue_updates,"repositories":sources,"note":"Merged PRs are not Final Testing PASS. Tasks with a final-test gate stay active until a PASS report is recorded."}
    if STATUS.exists():
        previous=json.loads(STATUS.read_text())
        comparable=lambda value:{k:v for k,v in value.items() if k!="checked_at"}
        if comparable(previous)==comparable(result): result["checked_at"]=previous.get("checked_at",checked)
    STATUS.write_text(json.dumps(result,indent=2)+"\n")
    DASHBOARD.write_text(json.dumps(dashboard_snapshot,indent=2,ensure_ascii=False)+"\n")
    return result

def commit(paths):
    subprocess.run(["git","config","user.name","github-actions[bot]"],check=True)
    subprocess.run(["git","config","user.email","41898282+github-actions[bot]@users.noreply.github.com"],check=True)
    subprocess.run(["git","add",*paths],check=True)
    if subprocess.run(["git","diff","--cached","--quiet"]).returncode==0: return
    subprocess.run(["git","commit","-m","chore: sync dashboard with GitHub activity"],check=True)
    subprocess.run(["git","push"],check=True)

def main():
    try:
        in_actions=os.getenv("GITHUB_ACTIONS")=="true"
        if in_actions:
            for test in ("test_github_sync.py","test_validator.py"):
                subprocess.run([sys.executable,str(ROOT/"scripts"/test)],check=True)
        result=sync(validate=in_actions); print(json.dumps(result,indent=2))
        if in_actions:
            commit(["tasks.json","KANBAN.md","archive/tasks-archive.json","sync-status.json","dashboard-data.json"])
        return 0
    except Exception as exc:
        failure={"status":"degraded","checked_at":now(),"error":str(exc),"note":"Sync did not complete. Task/archive changes were not committed; if a GitHub issue write failed partway, the next run will reconcile the remaining updates."}
        STATUS.write_text(json.dumps(failure,indent=2)+"\n"); print(json.dumps(failure,indent=2),file=sys.stderr)
        if os.getenv("GITHUB_ACTIONS")=="true": commit(["sync-status.json"])
        return 1

if __name__=="__main__": sys.exit(main())
