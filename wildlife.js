/* Task 1: Track Animal Sightings */
function logAnimalSightings(...animals) {
	console.log(`Spotted ${animals.length} animals:`);
	for (let i = 0; i < animals.length; i++) {
		console.log(animals[i]);
	}
}

logAnimalSightings("Elephant", "Rhino", "Tiger");

/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];
const combinedHabitats = [...forestHabitats, ...savannahHabitats];
console.log(combinedHabitats);

/* Task 3: Update Conservation Status */
const rhinoStatus = {
	population: 500,
	status: "Endangered"
};
const updatedRhinoStatus = {
	...rhinoStatus,
	population: 520,
	status: "Vulnerable",
	year: 2025
};
console.log(updatedRhinoStatus);

/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
	name: "Leo",
	age: 5,
	species: "Lion"
};
const lionWithGenetics = {
	...lionProfile,
	genetics: "Diverse"
};
console.log(lionProfile);
console.log(lionWithGenetics);
/*
 * Observations:
 * The spread operator creates a shallow copy of the object. Since lionProfile
 * only has primitive values at the top level, adding the genetics property
 * to the copy doesn't affect the original. Each object has its own separate
 * top-level properties.
 */

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
	waterQuality: "Good",
	foodSupply: {
		herbivores: "Abundant",
		carnivores: "Sufficient"
	}
};
const ecosystemCopy = { ...ecosystemHealth };
ecosystemCopy.waterQuality = "Excellent";
ecosystemCopy.foodSupply.herbivores = "Plentiful";

console.log(ecosystemHealth);
console.log(ecosystemCopy);
/*
 * Observations:
 * The top-level property waterQuality changed independently (Good in original,
 * Excellent in copy). However, the nested property herbivores changed in BOTH
 * objects to "Plentiful". This demonstrates the shallow copy limitation - the
 * spread operator only copies the top level. The nested foodSupply object is
 * shared between both variables, so modifying it affects both. For independent
 * nested objects, you need a deep copy.
 */