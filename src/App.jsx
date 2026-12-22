import { useState } from 'react';
function App() {
	const [count, setCount] =useState(0);
	return(
		<main>
			<h1>cloud computing Assignment - Updated</h1>
			<h2>Application</h2>
			<p>Developed by Habiba</p>
			<button onClick={() => setCount(count + 1)}>
				count:{count}
			</button>
		</main>
	);
}
export default App;
