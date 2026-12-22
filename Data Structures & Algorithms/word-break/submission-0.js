class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        const dp = Array(s.length + 1).fill(false);

        dp[0] = true;

        for (let i = 1; i <= s.length; i++) {
            for (let j = 0; j < i; j++) {
                const word = s.substring(j, i);

                if (dp[j] && wordDict.includes(word)) {
                    dp[i] = true;
                    break;
                }
            }
        }

        return dp[s.length];
    }
}

const solution = new Solution();

console.log(solution.wordBreak("leetcode", ["leet", "code"]));
// true

console.log(solution.wordBreak("applepenapple", ["apple", "pen"]));
// true

console.log(solution.wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]));
// false