import { useState } from 'react';
import { EditBtn } from './EditBtn';

export const GeneralInfo = () => {
	const [name, setName] = useState('Jane Doe');
	const [email, setEmail] = useState('janedoe@gmail.com');
	const [num, setNum] = useState('444-444-4444');
	const [showForm, setShowForm] = useState(false);
	const [isHovering, setIsHovering] = useState(false);

	const handleSubmit = () => {
		setShowForm(false);
	};

	return (
		<>
			{showForm ? (
				<form onSubmit={handleSubmit}>
					<div>
						<label htmlFor="name">Name: </label>
						<input
							type="text"
							id="name"
							name="name"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
					<div>
						<label htmlFor="email">Email: </label>
						<input
							type="email"
							id="email"
							name="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>
					<div>
						<label htmlFor="num">Phone Number: ###-###-####</label>
						<input
							type="tel"
							pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
							id="num"
							name="phone number"
							value={num}
							onChange={(e) => setNum(e.target.value)}
						/>
					</div>
					<button>Submit</button>
				</form>
			) : (
				<section
					id="general"
					tabIndex={0}
					onMouseEnter={() => setIsHovering(true)}
					onMouseLeave={() => setIsHovering(false)}
					onFocus={() => setIsHovering(true)}
				>
					<h2 id="name">{name}</h2>
					<p id="email">{email}</p>
					<p id="phone">{num}</p>
					{isHovering && (
						<EditBtn
							onFadeOut={() => setIsHovering(false)}
							showForm={() => setShowForm(true)}
						/>
					)}
				</section>
			)}
		</>
	);
};
