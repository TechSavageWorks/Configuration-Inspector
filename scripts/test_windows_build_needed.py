"""The Windows build is skipped only for docs-only changes and already-released versions."""
import unittest
from windows_build_needed import decide, docs_only_path


class WindowsBuildNeededTests(unittest.TestCase):
    def test_docs_only_paths(self):
        for path in ['README.md', 'AGENTS.md', 'docs/UPDATING.md', 'docs/images/hero.png', 'docs/agents/README.md']:
            self.assertTrue(docs_only_path(path), path)
        for path in ['VERSION', 'webview/index.html', 'scripts/package_portable.py', '.github/workflows/build-release.yml',
                     'docs/PORTABLE_README.txt', 'package.json']:
            self.assertFalse(docs_only_path(path), path)

    def test_pull_requests(self):
        self.assertFalse(decide('pull_request', 'refs/pull/1/merge', ['README.md', 'docs/images/hero.png'], None)[0])
        self.assertTrue(decide('pull_request', 'refs/pull/1/merge', ['README.md', 'webview/app.cpp'], None)[0])
        self.assertTrue(decide('pull_request', 'refs/pull/1/merge', ['docs/PORTABLE_README.txt'], None)[0])
        self.assertTrue(decide('pull_request', 'refs/pull/1/merge', None, None)[0], 'unknown change list builds')
        self.assertTrue(decide('push', 'refs/heads/feat/x', ['VERSION', 'docs/releases/9.9.9.md'], None)[0])

    def test_main(self):
        self.assertFalse(decide('push', 'refs/heads/main', ['README.md'], True)[0])
        self.assertFalse(decide('push', 'refs/heads/main', ['webview/app.cpp'], True)[0], 'built in its pull request')
        self.assertTrue(decide('push', 'refs/heads/main', ['README.md'], False)[0], 'new version always builds')
        self.assertTrue(decide('push', 'refs/heads/main', None, None)[0], 'GitHub unreachable builds')

    def test_manual_run_always_builds(self):
        self.assertTrue(decide('workflow_dispatch', 'refs/heads/main', [], True)[0])


if __name__ == '__main__':
    unittest.main()
