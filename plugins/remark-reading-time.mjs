import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

export function remarkReadingTime() {
  return function (tree, { data }) {
    const textOnPage = toString(tree);
    const readingTime = getReadingTime(textOnPage);
    data.astro.frontmatter.minutesRead = readingTime.text;
    // Ganze Minuten, mindestens 1 – für die Gehzeit-Anzeige
    data.astro.frontmatter.minutes = Math.max(1, Math.round(readingTime.minutes));
  };
}
