class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const n = nums.length;
        if (n === 0) return 0;
        if (n === 1) return nums[0];

        const robLinear = (start, end) => {
            let prev2 = 0;
            let prev1 = 0;

            for (let i = start; i <= end; i++) {
                let current = Math.max(prev1, prev2 + nums[i]);
                prev2 = prev1;
                prev1 = current;
            }

            return prev1;
        };

        // Case 1: Pehla ghar chhor kar (index 1 se n-1 tak)
        const case1 = robLinear(1, n - 1);

        // Case 2: Aakhri ghar chhor kar (index 0 se n-2 tak)
        const case2 = robLinear(0, n - 2);

        return Math.max(case1, case2);
    }
}
