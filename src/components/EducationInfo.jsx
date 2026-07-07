import { useState } from 'react';
import { DeleteBtn } from './DeleteBtn';
import { EditBtn } from './EditBtn';

export const EducationInfo = ({ id, deleteItem }) => {
	const [formData, setFormData] = useState({
		school: 'School Name',
		degree: 'Bachelor of Science',
		graduated: '2026-07',
	});
	const [showForm, setShowForm] = useState(false);
	const [isHovering, setIsHovering] = useState(false);
	const [formattedDate, setFormattedDate] = useState('July 2026');

	const handleSubmit = (e) => {
		e.preventDefault();
		setShowForm(false);
	};

	const handleInputChange = (e) => {
		if (e.target.name == 'graduated') {
			setFormattedDate(formatDate(e.target.value));
		}
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const formatDate = (date) => {
		const [year, month] = date.split('-');

		// Note: JavaScript months are 0-indexed, so we subtract 1
		// We use day '01' or '02' to avoid midnight timezone traps
		const dateObj = new Date(year, month - 1, 2);

		// Format using the user's browser locale
		const formatted = new Intl.DateTimeFormat('en-US', {
			month: 'long', // "July"
			year: 'numeric', // "2026"
		}).format(dateObj);

		return formatted;
	};

	return (
		<>
			{showForm ? (
				<form onSubmit={handleSubmit}>
					<div>
						<label htmlFor="school">School: </label>
						<input
							type="text"
							id="school"
							name="school"
							value={formData.school}
							onChange={handleInputChange}
						/>
					</div>
					<div>
						<label htmlFor="degree">Degree: </label>
						<input
							type="text"
							id="degree"
							name="degree"
							value={formData.degree}
							onChange={handleInputChange}
						/>
					</div>
					<div>
						<label htmlFor="date">Graduated: </label>
						<input
							type="month"
							id="graduated"
							name="graduated"
							value={formData.graduated}
							onChange={handleInputChange}
						/>
					</div>
					<button>Submit</button>
				</form>
			) : (
				<div
					className="group"
					id="education"
					tabIndex={0}
					onMouseEnter={() => setIsHovering(true)}
					onMouseLeave={() => setIsHovering(false)}
					onFocus={() => setIsHovering(true)}
				>
					<h3 id="school">{formData.school}</h3>
					<p id="degree">{formData.degree}</p>
					<p id="date">{formattedDate}</p>
					{isHovering && (
						<>
							<EditBtn showForm={() => setShowForm(true)} />
							<DeleteBtn
								onFadeOut={() => setIsHovering(false)}
								deleteItem={() => deleteItem(id)}
							/>
						</>
					)}
				</div>
			)}
		</>
	);
};
