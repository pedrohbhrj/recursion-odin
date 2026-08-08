export const fibs = (number) => {
  let values = [];
  values.push(0);
  values.push(1);

  for (let i = 1; i < number - 1; i++) {
    let firstValue = values[i - 1];
    let secondValue = values[i];

    const result = firstValue + secondValue;

    values.push(result);
  }

  return values;
};

export const fibsRec = (number, allValues) => {
  if (number <= 0) {
    return allValues;
  }
  if (allValues.length < 2) {
    if (number === 1) return [0];
    allValues.push(0);
    allValues.push(1);

    number -= 2;
  }

  const prevValue = allValues[allValues.length - 2];
  const lastValue = allValues[allValues.length - 1];

  allValues.push(prevValue + lastValue);

  number--;

  return fibsRec(number, allValues);
};

export const mergeSort = (numbers = []) => {
  if (numbers.length < 2) {
    return numbers;
  }
  const half = Math.floor(numbers.length / 2);

  const arrLeft = numbers.slice(0, half);
  const arrRight = numbers.slice(half);

  return merge(mergeSort(arrLeft), mergeSort(arrRight));
};

export const merge = (left, right) => {
  const result = [];
  while (left.length > 0 && right.length > 0) {
    if (left[0] <= right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }
  return [...result, ...left, ...right];
};
