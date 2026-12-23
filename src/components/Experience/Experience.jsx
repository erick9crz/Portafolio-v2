'use client';
import { useState } from 'react';
import Revelar from '@/components/Revelar/Revelar';
import s from './Experience.module.scss';
import {experience} from '@/data/content';

export default function Experience() {
	const [openHash, setOpenHash] = useState(experience.jobs[0].hash);

	return (
		<section id='experiencia' className={s.experience}>
			<div className='o-container'>
				<Revelar>
					<div className={s.head}>
						<h2>{experience.title}</h2>
						<span>{experience.hint}</span>
					</div>
					<div className={s.list}>
						{experience.jobs.map((item) => {
							const isOpen = openHash === item.hash;

							return (
								<article key={item.hash} className={`${s.item} ${isOpen ? s.itemOpen : ''}`}>
									<div className={s.rail} aria-hidden='true'>
										<span className={s.node} />
									</div>
									<div className={s.content}>
										{/* encabezado */}
										<div className={s.meta}>
											<span className={s.hash}>commit {item.hash}</span>
											{item.head && <span className={s.headTag}>HEAD → main</span>}
											<span className={s.years}>{item.years}</span>
										</div>

										<div className={s.heading}>
											{/* Rol y empresa */}
											<h3>
												<button type='button' aria-expanded={isOpen} aria-controls={`job-${item.hash}`} onClick={() => setOpenHash(isOpen ? null : item.hash)}>
													<span><strong>{item.role}</strong> @ {item.company}</span>
													<span className={s.chevron} aria-hidden='true' />
												</button>
											</h3>
											<p>{item.place}</p>
										</div>

										{/* descripcion */}
										<div className={`${s.body} ${isOpen ? s.bodyOpen : ''}`} id={`job-${item.hash}`}>
											<div className={s.bodyInner}>
												{/* sectores */}
												{item.sectors && <p><strong>{experience.sectorsLabel}</strong> {item.sectors}</p>}

												{/* actividades desarrolladas */}
												<ul>
													{item.bullets.map((ele) => (
														<li key={ele}>
															{ele}
														</li>
													))}
												</ul>

												{/* herramientas */}
												<ul className={s.tags}>
													{item.tags.map((tag) => (
														<li key={tag}>{tag}</li>
													))}
												</ul>
											</div>
										</div>
									</div>
								</article>
							);
						})}
					</div>
				</Revelar>
			</div>
		</section>
	);
}