import { EducationInfo } from './EducationInfo';
import { useState } from 'react';

export const EducationCtn = () => {
	const [EdInfoArray, setEdInfoArray] = useState([]);

	const handleAddEdInfo = () => {
		const newComponentData = { id: crypto.randomUUID() };
		setEdInfoArray([...EdInfoArray, newComponentData]);
	};

	const onDelete = (deletedId) => {
		setEdInfoArray(EdInfoArray.filter((item) => item.id !== deletedId));
	};

	return (
		<section>
			<div className="title-ctn">
				<h2>Education</h2>
				<button id="add-school-btn" onClick={handleAddEdInfo}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						height="24px"
						viewBox="0 -960 960 800"
						width="24px"
						fill="#1f1f1f"
					>
						<path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
					</svg>
				</button>
			</div>
			{EdInfoArray.map((item) => (
				<EducationInfo
					key={item.id}
					id={item.id}
					deleteItem={onDelete}
				/>
			))}
		</section>
	);
};
