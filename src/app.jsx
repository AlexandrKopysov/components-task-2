import { useState } from 'react';
import styles from './app.module.css';
import data from './data.json';

export const App = () => {
	const [steps, setSteps] = useState(data)
	const [activeIndex, setActiveIndex] = useState(0)

	const stepClick = (index) => {
		setActiveIndex(index)
	}

	const nextStep = () => {
		if (data.length - 1 === activeIndex) return
		setActiveIndex(activeIndex + 1)
	}

	const prevStep = () => {
		if (!activeIndex) return
		setActiveIndex(activeIndex - 1)
	}

	const start = () => {
		setActiveIndex(0)
	}

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<h1>Инструкция по готовке пельменей</h1>
				<div className={styles.steps}>
					<div className={styles['steps-content']}>
						{data[activeIndex].content}
					</div>
					<ul className={styles['steps-list']}>
						{
							steps.map((step, index) => (
								<li
									className={[styles['steps-item'], activeIndex >= index && styles.done].join(' ')}
									onClick={() => stepClick(index)}
									key={index}
								>
									<button className={styles['steps-item-button']}>{index}</button>
									<p>{step.title}</p>
								</li>
							))
						}
					</ul>
					<div className={styles['buttons-container']}>
						<button className={styles.button} disabled={activeIndex === 0} onClick={prevStep}>Назад</button>
						{
							steps.length - 1 !== activeIndex
								? <button className={styles.button} onClick={nextStep}>Далее</button>
								: <button className={styles.button} onClick={start}>Начать заново</button>
						}
					</div>
				</div>
			</div>
		</div>
	);
};
