class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        if(s.length===0 || s[0]==='0') return 0;
        const n = s.length;
        const dp = new Array(n+1).fill(0);
        dp[0] = 1;
        dp[1] = 1;
        for(let i=2; i<=n; i++){
        const oneDigit = Number(s[i-1]);
        const secondDigit = Number(s.substring(i-2,i));
        if(oneDigit >=1) dp[i] += dp[i-1];
        if(secondDigit >=10 && secondDigit <= 26) dp[i] += dp[i-2];

        }
        return dp[n]
    }
    
}
