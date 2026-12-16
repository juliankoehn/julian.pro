/**
 * Saubere Überschriftenhierarchie im Artikel:
 * - Eine führende h1 (Titel-Dublette aus dem Markdown) wird entfernt; den Titel trägt das Seitenschild.
 * - Alle übrigen Überschriften werden so verschoben, dass die höchste Ebene h2 ist.
 */
const LEVEL = /^h([1-6])$/;

export function rehypeNormalizeHeadings() {
    return function (tree) {
        const firstElement = tree.children.find((n) => n.type === "element");
        if (firstElement && firstElement.tagName === "h1") {
            tree.children.splice(tree.children.indexOf(firstElement), 1);
        }

        const headings = [];
        const walk = (node) => {
            if (node.type === "element" && LEVEL.test(node.tagName)) headings.push(node);
            (node.children || []).forEach(walk);
        };
        walk(tree);
        if (headings.length === 0) return;

        const min = Math.min(...headings.map((h) => Number(h.tagName[1])));
        const shift = 2 - min;
        if (shift === 0) return;
        for (const h of headings) {
            const level = Math.min(6, Math.max(2, Number(h.tagName[1]) + shift));
            h.tagName = `h${level}`;
        }
    };
}
