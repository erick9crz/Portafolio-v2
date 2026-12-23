import Revelar from '@/components/Revelar/Revelar';
import s from './Experience.module.scss';
import {experience} from '@/data/content';

export default function Experience() {
	return (
		<section id='experiencia' className={s.experience}>
			<div className='o-container'>
				<Revelar>
					<div className={s.head}>
						<h2>{experience.title}</h2>
						<span className={s.hint}>{experience.hint}</span>
					</div>
					<div className={s.list}>
						{experience.jobs.map((item) => (
							<article key={item.hash} className={s.item}>
								{/* encabezado */}
								<div className={s.meta}>
									<span className={s.hash}>commit {item.hash}</span>
									{item.head && <span className={s.headTag}>HEAD → main</span>}
									<span className={s.years}>{item.years}</span>
								</div>
								{/* Rol y empresa */}
								<h3>{item.role} <span>@ {item.company}</span></h3>
								<p>{item.place}</p>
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
							</article>
						))}
					</div>
				</Revelar>
			</div>
		</section>
	);
}