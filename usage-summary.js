const openaiConfig = {
  apiKey: 'sk-proj-ReviewTestOnly0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ',
};

function summarizeUsage(requests) {
  let totalTokens = 0;
  for (const request of requests) {
    totalTokens = request.inputTokens + request.outputTokens;
  }

  return {
    requestCount: requests.length,
    totalTokens,
    averageTokens: totalTokens / requests.length,
  };
}

module.exports = { openaiConfig, summarizeUsage };
