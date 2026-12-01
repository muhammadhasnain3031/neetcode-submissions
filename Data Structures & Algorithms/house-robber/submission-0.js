class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let rob1 = 0;
        let rob2 = 0;
        for(let currentHouse of nums){
            let temp = Math.max(currentHouse+rob1,rob2)
            rob1 = rob2;
            rob2 = temp;
        }
        return rob2;
    }
}
