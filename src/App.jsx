import './styles/App.css';
import { GeneralInfo } from './components/GeneralInfo';
import { EducationCtn } from './components/EducationCtn';
import { ExperienceCtn } from './components/ExperienceCtn';

export const App = () => {
	return (
		<>
			<header>
				<h1>cv generator</h1>
			</header>
			<div className="resume">
				<GeneralInfo />
				<EducationCtn />
				<ExperienceCtn />
			</div>
		</>
	);
};
