module.exports = {
  // Array.from('href="/facebook/react/commits?author=gaearon"'.matchAll(commitPattern), ([, href]) => href)
  // ["facebook/react/commits?author=gaearon"]
  commitPattern: /href="\/([^"/]+\/[^"/]+\/commits\?author=[^"]+)"/g,

  // Array.from('title="Label: Public" title="Label: Verified"'.matchAll(labelPattern), ([, label]) => label)
  // ["Public", "Verified"]
  labelPattern: /title="Label: ([^"]+)"/g,

  // Array.from('aria-label="reactjs" itemprop="follows"'.matchAll(organizationPattern), ([, organization]) => organization)
  // ["reactjs"]
  organizationPattern: /aria-label="([\w-]+)" itemprop="follows"/g,

  // Array.from('href="/stoe" href="/stoe/repo"'.matchAll(sponsorPattern), ([, href]) => href)
  // ["stoe"]
  sponsorPattern: /href="\/([\w-]+)".+alt="@\1"/g,

  // 'data-pagination-src=/sponsors/stoe/sponsors_partial?filter=active&amp;page=2'.match(paginationPattern)?.[1]
  // "2"
  paginationPattern: /data-pagination-src=\S+page=(\d+)/,

  // '"repository":{"url":"git+https://github.com/facebook/react.git"'.match(repositoryPattern)?.slice(1)
  // ["facebook", "react.git"]
  repositoryPattern: /"repository":{[^}]+github\.com[/:]([^"/]+)\/([^"/]+)/,

  // "react.git".replace(gitSuffixPattern, "")
  // "react"
  gitSuffixPattern: /\.git$/,

  // "https://github.com/facebook/react".match(ownerPattern)
  // ["https://github.com/facebook", "facebook"]
  ownerPattern: /^https:\/\/github\.com\/([^/?#]+)/,

  // "@mantine/hooks@^9.0.0".replace(packagePattern, "$1")
  // "@mantine/hooks"
  packagePattern: /^(.+)@([^@]+)$/,

  // '"version": "19.3.1"'.match(versionPattern)?.[1]
  // "19.3.1"
  versionPattern: /"version": "([^"]+)"/,

  // "react@^19.0.0\nscheduler@^0.x.x".split(whitespacePattern)
  // ["react@^19.0.0", "scheduler@^0.x.x"]
  whitespacePattern: /\s+/,
};
