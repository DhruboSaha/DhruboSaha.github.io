# Dhrubo Saha — academic homepage

Uses the original [Ruijie Zhu website source](https://github.com/RuijieZhu94/ruijiezhu) at commit `6551178b93d1ed53be00719aa526397e7d39487f`. The Sass, stylesheets, layouts, and JavaScript are unchanged. The MIT license and theme attribution are retained.

## Update content

- `_config.yml`: profile, contact links, site URL.
- `_pages/about.md`: homepage content.
- `_data/navigation.yml`: section links.
- `images/`: personal photo and publication illustrations. The two materials illustrations are schematics, not experimental figures.

The old template owner’s publications, posts, samples, personal images, and visitor-tracker account are removed. No visitor tracking is configured for this site.

## Build

```bash
bundle install
bundle exec jekyll serve
```

GitHub Pages publishes from the `main` branch at the repository root. This repository is separate from the existing Netlify personal site.
