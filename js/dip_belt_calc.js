$(document).ready(function() {

	let targetWeight = $('#targetWeight').val()
	let availablePlates = []

	retrieveValsAndTriggerCalc()

	$('#dipWeightForm').on('submit', function(e) {
		e.preventDefault()
		retrieveValsAndTriggerCalc()
	})

	function retrieveValsAndTriggerCalc() {
		targetWeight = $('#targetWeight').val()
		let availablePlatesStr = $('#availableWeights').val()
		
		if (targetWeight != '' && availablePlatesStr != '') {
			availablePlates = availablePlatesStr.replace(' ', '').split(',').map(Number)
			calc()
		}
	}

	function calc() {
		console.group('Calculation')
		console.log('Target Weight:', targetWeight)
		console.log('Available Plates: ', availablePlates)

		let dipPlates = {}
		let remainingWeight = parseInt(targetWeight)
		let maxPlates = 8
		availablePlates.sort((a,b) => b-a)
		let allCombinationsSet = new Set()

		getPlateCombinations(availablePlates, remainingWeight, [])

		let allCombinations = Array.from(allCombinationsSet).map(JSON.parse)
		let sortedAllCombinations = []
		for (let combination of allCombinations) {
			sortedAllCombinations.push(combination.sort((a,b) => b-a))
		}
		
		// Note: JSON.stringify doesn't preserve order, which makes a single Set of stringified arrays unreliable. 
		// Therefore, we attempt to dedupe the entire arra by converting it to a Set and back.
		let uniqueCombinations = Array.from(new Set(sortedAllCombinations.map(JSON.stringify))).map(JSON.parse).sort((a,b) => a.length - b.length)
		
		console.log('allCombinationsSet:', allCombinationsSet)
		console.log('sortedAllCombinations:', sortedAllCombinations)
		console.log('uniqueCombinations:', uniqueCombinations)

		let finalPlateLayouts = getFinalPlateLayout(uniqueCombinations)
		console.log('finalPlateLayouts:', finalPlateLayouts)

		function getFinalPlateLayout(combinations) {
			let finalLayouts = []

			// By order of total number of plates, consider each candidate configuration to see if it's balanced and has correct sum (just to be safe)
			for (let combination of combinations) {
				// If we have two final selections already, don't continue
				if (finalLayouts.length >= 2) break

				let sum = 0
				sum = combination.reduce((a,b) => a+b, sum)

				console.log('combination:', combination)
				console.log('sum:', sum)

				// If sum is incorrect for whatever reason, or we are beyond reasonable max plates, disqualify this combination
				if (sum != targetWeight || combination.length > maxPlates) continue

				// Balancing the combination will be different depending on whether it's an odd or even number
				if (combination.length === 1) {
					finalLayouts.push(combination)
				}
				else if (combination.length % 2 === 1) {
					// An odd array of unique elements is not balanced
					if (combination.every(isUnique)) continue

					// Try moving the largest plate to the middle
					let balancedCombination = [...combination]
					let first = balancedCombination.shift()
					balancedCombination.splice(balancedCombination.length/2, 0, first)
					console.log('balancedCombination:', balancedCombination)

					let isBalanced = (balancedCombination.slice(0, balancedCombination.length/2).reduce((a,b) => a+b) ===
										balancedCombination.slice(balancedCombination.length/2 + 1, balancedCombination.length).reduce((a,b) => a+b))

					if (isBalanced) finalLayouts.push(balancedCombination)
				}
				else {
					// Disqualify if the heaviest weight has an odd count
					if (combination.filter(a => a == combination[0]).length % 2 === 1) continue	

					// If all the values are the same, this can be considered a final candidate
					if (combination.every(val => val === combination[0])) {
						finalLayouts.push(combination)
					}
					else {
						// For a case where there are multiple even sets of plates, arrange the plates centrally and use it
						const counts = {}
						let allEven = true
						for (const num of combination) {
							counts[num] = counts[num] ? counts[num] + 1 : 1
						}
						for (const [key, value] of Object.entries(counts)) {
							if (value % 2 === 1) allEven = false
						}
						if (allEven) {
							let balancedCombination = []
							let sideSelector = true
							for (const [key, value] of Object.entries(counts).reverse()) {
								for (let i = 0; i < value; i++) {
									if (sideSelector) balancedCombination.push(key)
									else balancedCombination.unshift(key)
									sideSelector = !sideSelector
								}	
							}

							finalLayouts.push(balancedCombination)
						}
						else {
							// Try moving the largest plates to the middle
							let balancedCombination = [...combination]
							let first = balancedCombination[0]
							let heaviestPlates = []
							while (balancedCombination.indexOf(first) != -1) {
								heaviestPlates.push(balancedCombination.shift())
							}

							balancedCombination.splice(balancedCombination.length / 2, 0, ...heaviestPlates)

							let isBalanced = (balancedCombination.slice(0, balancedCombination.length/2).reduce((a,b) => a+b) ===
												balancedCombination.slice(balancedCombination.length/2, balancedCombination.length).reduce((a,b) => a+b))
											
							if (isBalanced) finalLayouts.push(balancedCombination)
						}
					} 					
				}
			}


			return finalLayouts
		}

		function isUnique(value, index, array) {
			return array.indexOf(value) === array.lastIndexOf(value)
		}

		// Main brute force algo
		function getPlateCombinations(plates, weightLeft, currentCombination) {
			console.log('===iterativeGetPlateCombinations===')
			console.log('plates:', plates)
			console.log('weightLeft:', weightLeft)
			console.log('currentCombination:', currentCombination)
			
			// Do not continue with any combinations that are over max plates
			if (currentCombination.length > maxPlates) return
			
			if (weightLeft <= 0 || plates.length === 0) {
				allCombinationsSet.add(JSON.stringify(currentCombination))
				return
			}

			for (let plate of plates) {
				console.log('plate:', plate)

				if (plate < weightLeft) {
					let plateQuotient = Math.floor(weightLeft / plate)
					let remainder = weightLeft % plate
					
					console.log('plateQuotient:', plateQuotient)
					console.log('remainder:', remainder)


					if (plates.length > 1) {
						for (let i = 1; i <= plateQuotient; i++) {
							let newWeightLeft = weightLeft - (i * plate)
							let newCurrentCombination = [...currentCombination]
							let newPlates = [...plates]
							newPlates.shift()
							
							for (let j = 0; j < i; j++) {
								newCurrentCombination.push(plate)
							}
	
							getPlateCombinations(newPlates, newWeightLeft, newCurrentCombination)						
						}
					}
					else {
						weightLeft = weightLeft - (plateQuotient * plate)
						let newCurrentCombination = [...currentCombination]

						// Do not continue with any combinations that are over max plates
						if ((newCurrentCombination.length + plateQuotient) > maxPlates) {
							break
						}
						else {
							for (let j = 0; j < plateQuotient; j++) {
								newCurrentCombination.push(plate)
							}
							allCombinationsSet.add(JSON.stringify(newCurrentCombination))
						}
					}
				}
				else if (plate === weightLeft) {
					let newCurrentCombination = [...currentCombination]
					newCurrentCombination.push(plate)
					allCombinationsSet.add(JSON.stringify(newCurrentCombination))
				}
			}
		}
		
		let outputStr = ''

		if (finalPlateLayouts.length === 0) {
			outputStr += 'Unable to reach target weight in a balanced configuration. Please try a different target weight or change the available weights.'
		}
		else {			
			outputStr += '</p><h4>Plate Layout:</h4>'
			finalPlateLayouts.forEach(function(layout, index) {
				if (index > 0) outputStr += '<br><br><h4>Alternative:</h4>'

				for (let plate of layout) {
					let transformedPlateHeight = 30 + plate * 2.5
					outputStr += '<div class ="plate" style="height:' + transformedPlateHeight + 'px;line-height:' + transformedPlateHeight + 'px;">' + plate + '</div>'
				}
			})
		}

		$('#result').empty()
		$('#result').append(outputStr)

		console.groupEnd();
	}
});

	
