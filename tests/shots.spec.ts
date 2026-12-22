import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';

const pages = [
  { name: 'home-en', path: '/en/' },
  { name: 'home-fr', path: '/fr/' },
  { name: 'projects-fr', path: '/fr/projects/' },
  { name: 'project-fr', path: '/fr/projects/investment-thesis/' },
  { name: 'trail-fr', path: '/fr/trail/' },
  { name: 'about-fr', path: '/fr/about/' },
  { name: 'styleguide', path: '/styleguide/' },
];

const themes = ['dark', 'light'] as const;

for (const page of pages) {
  for (const theme of themes) {
    test(`capture ${page.name} (${theme})`, async ({ page: browserPage }, testInfo) => {
      // /styleguide n'existe pas dans un build de production : on le saute sans échouer.
      if (page.name === 'styleguide' && !existsSync('out/styleguide/index.html')) {
        test.skip(true, 'styleguide stripped from this build');
      }

      // Le thème est lu dans localStorage avant le premier rendu, comme pour un visiteur.
      await browserPage.addInitScript((value) => {
        try {
          localStorage.setItem('theme', value);
        } catch {
          // Stockage indisponible : la capture se fera dans le thème du système.
        }
      }, theme);

      const response = await browserPage.goto(page.path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await browserPage.evaluate(() => document.fonts.ready);

      await browserPage.screenshot({
        path: `screenshots/${testInfo.project.name}-${page.name}-${theme}.png`,
        fullPage: true,
      });
    });
  }
}
