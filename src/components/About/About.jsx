import { about } from '@/data/content';
import Revelar from '@/components/Revelar/Revelar';
import s from './About.module.scss';

export default function About() {
	return (
		<section id='sobre-mi' className={s.about}>
			<div className='o-container'>
				<Revelar>
					<div className={s.grid}>
						<div>
							<h2>{about.title}</h2>
							
							{about.paragraphs.map((p) => (
								<p key={p}>{p}</p>
							))}

							<ul className={s.skills}>
								{about.skills.map((item) => {
									return (
										<li key={item} className={s.skill}>
											<span className={s.arrow} aria-hidden='true'>→</span>
											{item}
										</li>
									);
								})}
							</ul>
						</div>
						<div className={s.config}>
							<div className={s.configBar}>
								<span>{about.config.file}</span>
								<span className={s.saved}><span aria-hidden='true'>●</span> {about.config.saved}</span>
							</div>
							<div className={s.code}>
								<div className={s.line}>
									<span className={s.keyword}>export const </span>
									<span className={s.name}>erick</span>
									<span className={s.punc}> = {'{'}</span>
								</div>
								{about.config.entries.map((entry) => (
									<div key={entry.key} className={s.row}>
										<span className={s.key}>{entry.key}</span>
										<span className={s.punc}>: </span>
										<span className={s[entry.type]}>{entry.value}</span>
										<span className={s.punc}>,</span>
									</div>
								))}
								<div className={`${s.line} ${s.punc}`}>{'};'}</div>
							</div>
						</div>
					</div>
				</Revelar>
			</div>
		</section>
	);
}