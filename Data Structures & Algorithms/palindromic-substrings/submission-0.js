class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let count = 0;
        const expandFromCenter = (left,right)=>{
            while(left >=0 && right < s.length && s[left]===s[right]){
                count ++
                left --;
                right++;
            }
        }
        for(let i=0; i<s.length; i++){
            expandFromCenter(i,i);
            expandFromCenter(i,i+1)
        }
        return count;
    }
}
