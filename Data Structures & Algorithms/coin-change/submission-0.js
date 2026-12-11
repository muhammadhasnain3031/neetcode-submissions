class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        // 1. Register (dp array) banaya jisme har jagah ek namumkin bari value (amount + 1) rakh di
        const dp = new Array(amount + 1).fill(amount + 1);

        // 2. Base case: 0 rupay banane ke liye 0 sikke chahiye
        dp[0] = 0;

        // 3. 1 se lekar target amount tak har qeemat ka jawab register mein likhein
        for (let a = 1; a <= amount; a++) {
            // Har mojooda sikke (coin) ko check karein
            for (let coin of coins) {
                // Agar sikka current amount 'a' se chota ya barabar hai
                if (a - coin >= 0) {
                    // Purane jawab aur (1 naya sikka + baqi bache paison ka jawab) mein se chota chunein
                    dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
                }
            }
        }

        // 4. Agar aakhri jawab update nahi hua (amount + 1 hi raha), toh -1 return karein, warna jawab dein
        return dp[amount] > amount ? -1 : dp[amount];
    }
}
