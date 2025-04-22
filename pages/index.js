import Landing from "../components/Landing";
import React, { Suspense } from "react";
import Introduction from "../components/Introduction"; // complete this
import Stats from "../components/Stats"; //complete this
import Upcoming from "../components/Upcoming"; // complete this
import Learn from "../components/Learn"; // compelte this
import Inspire from "../components/Inspire"; // compelte this
import Head from "next/head";
import Opportunities from "../components/Opportunities"; // complete this
const IndexPage = () => {
	return (
		<div className='overflow-y-auto overflow-x-auto'>
			<Head>
				<title>ACM at UCR</title>
				<meta
					name='google-site-verification'
					content='Dhlj3InpaVTeHOboDsi4NyEj6SbZSK7YhwNFzSUix8w'
				/>
			</Head>
			<Landing />
			<Suspense fallback={<div>Loading...</div>}>
				<section>
					{/* Complete this */}
					
				</section>
			</Suspense>
		</div>
	);
};

export default IndexPage;

// DO NOT EDIT
