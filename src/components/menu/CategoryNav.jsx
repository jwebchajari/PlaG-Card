"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./menu.module.css";

export default function CategoryNav({ sections }) {
	const [active, setActive] = useState(sections[0]?.id);
	const listRef = useRef(null);
	const lock = useRef(false);

	// Scrollspy: the section crossing the upper third of the viewport is active.
	useEffect(() => {
		const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
		if (!els.length) return;
		const obs = new IntersectionObserver(
			(entries) => {
				if (lock.current) return;
				const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
				if (hit) setActive(hit.target.id);
			},
			{ rootMargin: "-120px 0px -60% 0px" }
		);
		els.forEach((el) => obs.observe(el));
		return () => obs.disconnect();
	}, [sections]);

	// Keep the active chip visible. Only the list moves, and without animation:
	// scrollIntoView also touches the page and cuts the visitor's own scroll.
	useEffect(() => {
		const list = listRef.current;
		const chip = list?.querySelector(`[data-id="${active}"]`);
		if (!chip) return;
		const l = list.getBoundingClientRect();
		const c = chip.getBoundingClientRect();
		list.scrollLeft += c.left + c.width / 2 - (l.left + l.width / 2);
	}, [active]);

	function go(e, id) {
		e.preventDefault();
		const el = document.getElementById(id);
		if (!el) return;
		setActive(id);
		lock.current = true;
		el.scrollIntoView({ behavior: "instant", block: "start" });
		history.replaceState(null, "", `#${id}`);
		setTimeout(() => (lock.current = false), 100);
	}

	if (sections.length < 2) return null;

	return (
		<nav className={styles.catnav} aria-label="Categorías del menú">
			<ul ref={listRef} className={styles.catList}>
				{sections.map((s) => (
					<li key={s.id}>
						<a
							href={`#${s.id}`}
							data-id={s.id}
							className={`${styles.catChip} ${active === s.id ? styles.catChipActive : ""}`}
							aria-current={active === s.id ? "true" : undefined}
							onClick={(e) => go(e, s.id)}
						>
							{s.label}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
