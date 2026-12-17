"""Decide whether CI needs the Windows build (and, on main, signing and publishing).

Docs-only changes don't change Config_Inspector.exe or the portable download, so the
Windows build, signing and release steps are skipped for them (owner request, 2026-12-17:
save build time). On main the Windows build runs only when the release for VERSION
doesn't exist yet; a merge that leaves VERSION unchanged was already built in its pull
request. Anything unclear (no change list, GitHub unreachable) builds.

Usage in CI: python3 scripts/windows_build_needed.py --event EVENT --ref REF --base SHA
Writes build=true|false to $GITHUB_OUTPUT when set, and prints the reason.
"""
import argparse
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
# Files under docs/ that the Windows build or the portable package reads.
BUILD_INPUTS_IN_DOCS = {'docs/PORTABLE_README.txt'}


def docs_only_path(path):
    if path in BUILD_INPUTS_IN_DOCS:
        return False
    return path.startswith('docs/') or path.endswith('.md')


def decide(event, ref, changed, release_exists):
    """Return (build, reason). changed is a list of paths or None when unknown;
    release_exists is True, False or None (unknown)."""
    if event == 'workflow_dispatch':
        return True, 'manual run'
    if event == 'push' and ref == 'refs/heads/main':
        if release_exists is None:
            return True, 'could not check the release for VERSION'
        if release_exists:
            return False, 'the release for VERSION already exists (VERSION unchanged)'
        return True, 'new version to release'
    if changed is None:
        return True, 'no change list'
    if not changed:
        return False, 'no file changes'
    if all(docs_only_path(p) for p in changed):
        return False, 'documentation-only change'
    return True, 'source or build files changed'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True, stderr=subprocess.DEVNULL)


def changed_files(base):
    if not base or set(base) == {'0'}:
        return None
    try:
        try:
            git('cat-file', '-e', base + '^{commit}')
        except subprocess.CalledProcessError:
            git('fetch', '--depth=1', 'origin', base)
        return [p for p in git('diff', '--name-only', base, 'HEAD').splitlines() if p]
    except (subprocess.CalledProcessError, OSError):
        return None


def release_exists(repository):
    version = (ROOT / 'VERSION').read_text(encoding='utf-8').strip()
    result = subprocess.run(['gh', 'api', f'repos/{repository}/releases/tags/v{version}', '--silent'],
                            capture_output=True, text=True)
    if result.returncode == 0:
        return True
    return False if 'HTTP 404' in result.stderr else None


def main(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument('--event', required=True)
    parser.add_argument('--ref', default='')
    parser.add_argument('--base', default='')
    args = parser.parse_args(argv)
    main_push = args.event == 'push' and args.ref == 'refs/heads/main'
    changed = None if main_push else changed_files(args.base)
    exists = release_exists(os.environ.get('GITHUB_REPOSITORY', '')) if main_push else None
    build, reason = decide(args.event, args.ref, changed, exists)
    print(f"Windows build {'needed' if build else 'skipped'}: {reason}")
    output = os.environ.get('GITHUB_OUTPUT')
    if output:
        with open(output, 'a', encoding='utf-8') as f:
            f.write(f"build={'true' if build else 'false'}\n")
    return 0


if __name__ == '__main__':
    sys.exit(main())
