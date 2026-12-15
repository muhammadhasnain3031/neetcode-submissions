class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let res = nums[0];
        let curMax = 1;
        let curMin = 1;
        for(let n of nums){
            let temp = curMax * n;
            curMax = Math.max(temp,curMin * n, n);
            curMin = Math.min(temp,curMin * n, n);
            res = Math.max(res, curMax)
        }
        return res;
    }
}
