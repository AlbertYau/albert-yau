$(document).ready(function() {

	let targetWeight = $('#targetWeight').val()
	let availablePlates = []

	
	$('#dipWeightForm input').on('change', retrieveValsAndTriggerCalc)
	$('#dipWeightForm').on('submit', function(e) {
		e.preventDefault()
		retrieveValsAndTriggerCalc()
	})

	function retrieveValsAndTriggerCalc() {
		targetWeight = $('#targetWeight').val()
		availablePlates = $('#availableWeights').val()
		
		if (targetWeight != '' && availablePlates != '') {
			availablePlates = availablePlates.replace(' ', '').split(',').map(Number)
			calc()
		}
	}

	function calc() {
		console.group('Calculation')
		console.log('Target Weight:', targetWeight)
		console.log('Available Plates: ', availablePlates)

		let dipPlates = {}
		let remainingWeight = targetWeight
		let maxPlates = 8
		availablePlates.sort((a,b) => b-a)

		considerPlate(0)

		function considerPlate(index) {
			let plate = availablePlates[index]

			console.log('considerPlate | index: %s | plate: %s | remainingWeight: %s', index, plate, remainingWeight)
			// console.log('dipPlates:', dipPlates)

			if (index > availablePlates.length) 
				console.log('Stopping calculation due to overindex')

			// If current plate is too big, skip
			if (plate > remainingWeight) {
				considerPlate(index + 1)
			}
			// If current plate is just right, use it if it's the only single plate. Otherwise skip
			else if (plate == remainingWeight) {
				if (Object.keys(dipPlates).length === 0) {
					dipPlates[plate] = 1
					subtractWeight(plate)
				}
				else {
					considerPlate(index + 1)
				}
			}
			// If current plate is smaller, see what remains
			else if (plate < remainingWeight) { 
				let plateQuotient = remainingWeight / plate
				let platesToAdd = Math.floor(plateQuotient)

				console.info(plateQuotient, platesToAdd)

				// If current plate can go evenly into remaining weight, immediately use it
				if (plateQuotient % 1 === 0 && platesToAdd <= maxPlates) {
					dipPlates[plate] = platesToAdd
					subtractWeight(plate * platesToAdd)
				}
				// If current plate is the first single plate, that will result in an even amount afterwards, then use it
				else if (!Object.values(dipPlates).includes(1) && ((remainingWeight - plate) % 2 == 0) && 
					((remainingWeight / availablePlates[index + 1] % 1 != 0) && ((remainingWeight / availablePlates[index + 1] <= maxPlates)))) {
					dipPlates[plate] = 1
					subtractWeight(plate)
					considerPlate(index + 1)
				}
				// If the current plate can be used in an even amount, resulting in an even amount afterwards, then use it
				else if (platesToAdd % 2 == 0 && ((remainingWeight - (platesToAdd * plate)) % 2 == 0) && platesToAdd <= maxPlates) {
					dipPlates[plate] = platesToAdd
					subtractWeight(platesToAdd * plate)
					considerPlate(index + 1)
				}
				else {
					considerPlate(index + 1)
				}
			}
		}
				
		function subtractWeight(amount) {
			remainingWeight -= amount
			console.log('Subtracting %s from weight. Remaining weight: %s', amount, remainingWeight)
		}

		// Construct final array
		let keys = Object.keys(dipPlates).sort(((a,b) => b-a))
		let finalPlateLayout = []
		keys.forEach(function(key, index) {
			if (index === 0) {
				for (let i = 0; i < dipPlates[key]; i++) finalPlateLayout.push(key)
			}
			// In an unlikely case where there are an even number of primary plates but an odd number of a secondary plate, we may have to move a secondary plate to the center to maintain balance
			// Note: This is extremely hacky and could probably be replaced with a general balancing function
			else if (index === 1 && dipPlates[keys[0]] % 2 === 0 && dipPlates[key] % 2 === 1) {		
				finalPlateLayout.splice(finalPlateLayout.length / 2, 0, key)

				for (let i = 0; i < dipPlates[key] - 1; i++) {
					if (i % 2 === 1) {
						finalPlateLayout.unshift(key)
					}
					else { 
						finalPlateLayout.push(key)
					}
				}
			}
			else {
				for (let i = 0; i < dipPlates[key]; i++) {
					if (i % 2 === 1) {
						finalPlateLayout.unshift(key)
					}
					else { 
						finalPlateLayout.push(key)
					}
				}
			}
		})


		let outputStr = ''

		if (Object.keys(dipPlates).length === 0) {
			outputStr += 'Unable to exactly reach target weight reasonably. Please try a different target weight or change / add to the available weights.'
		}
		else {
			outputStr += '<h4>Weight amounts:</h4><p>'
			keys.forEach(function(key, index) {
				outputStr += '<div>' + key + ': ' + dipPlates[key] + 'x</div>'
			})
			
			outputStr += '</p><h4>Visualization:</h4>'
			finalPlateLayout.forEach(function(plate) {
				let transformedPlateHeight = 30 + plate * 2.5
				outputStr += '<div class ="plate" style="height:' + transformedPlateHeight + 'px;line-height:' + transformedPlateHeight + 'px;">' + plate + '</div>'
			})
		}

		$('#result').empty()
		$('#result').append(outputStr)

		console.log('dipPlates:', dipPlates)
		console.log('finalPlateLayout:', finalPlateLayout)
		console.groupEnd();
	}
});

	
