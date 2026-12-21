#!/usr/bin/env python3
"""Unit tests for safe, idempotent GitHub task reconciliation."""
import importlib.util, json, tempfile, unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location("sync_github",Path(__file__).with_name("sync_github.py"))
m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)

class SyncTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory(); root=Path(self.tmp.name)
  self.old=(m.TASKS,m.BOARD,m.ARCHIVE,m.STATUS,m.DASHBOARD,m.api)
  m.TASKS=root/"tasks.json"; m.BOARD=root/"KANBAN.md"; m.ARCHIVE=root/"archive/tasks-archive.json"; m.STATUS=root/"sync-status.json"; m.DASHBOARD=root/"dashboard-data.json"
  self.task={"id":"MEM-999","title":"Test task","owner":"Testing Specialist","status":"review","priority":"high","requires_final_test":True,"acceptance_criteria":["Pass"],"evidence":[],"pull_request_url":"https://github.com/johnthecool280/Mp3/pull/99"}
  m.TASKS.write_text(json.dumps({"tasks":[self.task]})); m.BOARD.write_text("# Test\n\n## Review\n- [ ] **MEM-999 — Test task** — Testing Specialist\n\n## Working rules\n- Keep synchronized.\n")
  self.responses={}; self.patches=[]
  def fake(path,method="GET",payload=None):
   if method=="PATCH": self.patches.append((path,payload)); return {"state":"closed"}
   if path not in self.responses: raise RuntimeError("fixture missing: "+path)
   return self.responses[path]
  m.api=fake
  self.responses["/repos/johnthecool280/Mp3/pulls/99"]={"state":"closed","merged":True,"updated_at":"2026-01-01T00:00:00Z","merged_at":"2026-01-01T00:00:00Z","merge_commit_sha":"abc"}
  self.responses["/repos/johnthecool280/Memory-/issues?state=open&per_page=50&sort=updated"]=[{"number":5,"title":"Issue","html_url":"https://github.com/x/y/issues/5","updated_at":"2026-01-01T00:00:00Z"}]
  self.responses["/repos/johnthecool280/Memory-/pulls?state=open&per_page=50&sort=updated"]=[{"number":6,"title":"PR","html_url":"https://github.com/x/y/pull/6","updated_at":"2026-01-01T00:00:00Z","head":{"ref":"feature"},"draft":False}]
  for repo in ("johnthecool280/Memory-","johnthecool280/Mp3"):
   self.responses[f"/repos/{repo}/commits?per_page=30"]=[{"sha":"abc","html_url":"https://github.com/x/y/commit/abc","commit":{"committer":{"date":"2026-01-01T00:00:00Z"}}}]
   self.responses[f"/repos/{repo}/actions/runs?per_page=30"]={"workflow_runs":[]}
 def tearDown(self):
  m.TASKS,m.BOARD,m.ARCHIVE,m.STATUS,m.DASHBOARD,m.api=self.old; self.tmp.cleanup()
 def test_dashboard_snapshot_contains_issues_prs_and_timestamp(self):
  m.sync(); snap=json.loads(m.DASHBOARD.read_text())
  self.assertTrue(snap["generated_at"]); self.assertEqual(snap["issues"][0]["number"],5); self.assertEqual(snap["pull_requests"][0]["number"],6)
  self.assertIn("workflow_runs",snap["repositories"]["johnthecool280/Memory-"])
 def test_merged_pr_stays_in_final_testing(self):
  r=m.sync(); t=json.loads(m.TASKS.read_text())["tasks"][0]
  self.assertEqual(t["status"],"final_testing"); self.assertEqual(t["github_pr_state"],"merged"); self.assertEqual(r["active_task_count"],1)
 def test_pass_archives_and_closes_linked_issue(self):
  t=dict(self.task,final_test={"result":"PASS","report":"reports/pass.md"},issue_number=77)
  m.TASKS.write_text(json.dumps({"tasks":[t]})); self.responses["/repos/johnthecool280/Memory-/issues/77"]={"state":"open"}
  r=m.sync(); self.assertEqual((r["active_task_count"],r["archived_task_count"]),(0,1))
  self.assertEqual(self.patches,[("/repos/johnthecool280/Memory-/issues/77",{"state":"closed","state_reason":"completed"})])
 def test_api_read_failure_is_fail_closed(self):
  del self.responses["/repos/johnthecool280/Mp3/actions/runs?per_page=30"]
  with self.assertRaises(RuntimeError): m.sync()
  self.assertFalse(self.patches); self.assertEqual(json.loads(m.TASKS.read_text())["tasks"][0]["status"],"review")
 def test_closed_unmerged_pr_does_not_change_task_status(self):
  self.responses["/repos/johnthecool280/Mp3/pulls/99"]["merged"]=False
  r=m.sync(); t=json.loads(m.TASKS.read_text())["tasks"][0]
  self.assertEqual(t["status"],"review"); self.assertEqual(t["github_pr_state"],"closed_unmerged"); self.assertEqual(r["archived_task_count"],0)
 def test_repeat_sync_does_not_duplicate_archive(self):
  t=dict(self.task,final_test={"result":"PASS","report":"reports/pass.md"})
  m.TASKS.write_text(json.dumps({"tasks":[t]})); m.sync(); m.sync()
  self.assertEqual(len(json.loads(m.ARCHIVE.read_text())["archived_tasks"]),1)

if __name__=="__main__": unittest.main(verbosity=2)
