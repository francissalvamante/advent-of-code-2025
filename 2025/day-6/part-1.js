process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  let input = chunk.split(/\r\n/);

  let answerSum = Array.from({
    length: input[0].trim().split(/\s+/).length,
  }).fill(0);
  let answerProd = Array.from({
    length: input[0].trim().split(/\s+/).length,
  }).fill(1);

  input.forEach((i, idx) => {
    if (idx === input.length - 1) {
      return;
    }
    let nums = i.trim().split(/\s+/);
    for (let j = 0; j < nums.length; j++) {
      answerSum[j] += +nums[j];
      answerProd[j] *= +nums[j];
    }
  });

  let finalAnswer = 0;
  let operands = input[input.length - 1].trim().split(/\s+/);
  for (let i = 0; i < operands.length; i++) {
    finalAnswer += operands[i] === "+" ? answerSum[i] : answerProd[i];
  }
  console.log(finalAnswer);
});
