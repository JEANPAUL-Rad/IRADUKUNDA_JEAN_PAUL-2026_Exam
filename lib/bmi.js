function calculateBmi(weightValue, heightValue) {
  const weight = Number(weightValue)
  const inputHeight = Number(heightValue)

  if (!Number.isFinite(weight) || weight <= 0) {
    throw new Error("Enter a valid weight greater than zero.")
  }
  if (!Number.isFinite(inputHeight) || inputHeight <= 0) {
    throw new Error("Enter a valid height greater than zero.")
  }

  const heightInMeters = inputHeight <= 3
    ? inputHeight
    : inputHeight < 10
      ? inputHeight / 3.281
      : inputHeight / 100

  return weight / (heightInMeters * heightInMeters)
}

module.exports = { calculateBmi }
