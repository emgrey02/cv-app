import { useState } from 'react';
import { DeleteBtn } from './DeleteBtn';
import { EditBtn } from './EditBtn';

export const ExperienceInfo = ({ id, deleteItem }) => {
	const [formData, setFormData] = useState({
		companyName: 'Company Name',
		position: 'Position at company',
		responsibilities: 'your job responsibilities',
		startDate: '2023-02',
		endDate: '2024-05',
	});
	const [showForm, setShowForm] = useState(false);
	const [isHovering, setIsHovering] = useState(false);
	const [formattedStartDate, setFormattedStartDate] =
		useState('February 2023');
	const [formattedEndDate, setFormattedEndDate] = useState('May 2024');

	const handleSubmit = (e) => {
		e.preventDefault();
		setShowForm(false);
	};

	const handleInputChange = (e) => {
		if (e.target.name == 'startDate') {
			setFormattedStartDate(formatDate(e.target.value));
		} else if (e.target.name == 'endDate') {
			setFormattedEndDate(formatDate(e.target.value));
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
						<label htmlFor="company">Company: </label>
						<input
							type="text"
							id="company"
							name="companyName"
							value={formData.companyName}
							onChange={handleInputChange}
						/>
					</div>
					<div>
						<label htmlFor="positionn">Position: </label>
						<input
							type="text"
							id="position"
							name="position"
							value={formData.position}
							onChange={handleInputChange}
						/>
					</div>
					<div>
						<label htmlFor="responsibilities">
							Responsibilities:{' '}
						</label>
						<textarea
							id="responsibilities"
							name="responsibilities"
							rows="4"
							defaultValue={formData.responsibilities}
							onChange={handleInputChange}
						></textarea>
					</div>
					<div>
						<label htmlFor="startDate">Start Date: </label>
						<input
							type="month"
							id="startDate"
							name="startDate"
							value={formData.startDate}
							onChange={handleInputChange}
						/>
					</div>
					<div>
						<label htmlFor="endDate">End Date: </label>
						<input
							type="month"
							id="endDate"
							name="endDate"
							value={formData.endDate}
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
					<h3 id="companyName">{formData.companyName}</h3>
					<p id="positionText">{formData.position}</p>
					<p id="responsibilitiesText">{formData.responsibilities}</p>
					<p id="dates">
						{formattedStartDate} - {formattedEndDate}
					</p>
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
