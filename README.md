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

## Education assets and link behavior

The Georgia Tech logo is the primary logo from the [official brand guide](https://brand.gatech.edu/our-look/logos), downloaded without modification. The NTU logo is retained from the original template asset. University graduation years are category headings above the education cards. The 2026 master’s graduation year follows the author’s updated biography.

`assets/js/new-tab-links.js` is an additional owner-requested behavior: all navigable links outside the top navigation open in new tabs, bypassing the original template’s same-tab smooth-scroll and image-popup handlers. The original theme CSS, Sass, layouts, and original JavaScript files remain unchanged.

Symbol-only education assets are the [Georgia Tech monogram](https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo.svg) and [NTU coat of arms](https://en.wikipedia.org/wiki/File:Nanyang_Technological_University_coat_of_arms_vector.svg), downloaded without alteration. The university names remain in the right-hand card text. Publications are grouped by year.
