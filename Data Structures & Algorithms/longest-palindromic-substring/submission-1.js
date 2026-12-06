class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        if(!s || s.length < 1) return '';
        let start = 0;
        let maxLen = 0;
        const expandFromCenter = (left,right)=>{
            while(left >=0 && right < s.length && s[left]===s[right]){
                const currentLen = right - left +1;
                if(currentLen > maxLen){
                    maxLen = currentLen;
                    start = left;
                }
                left --
                right ++
            }
        }
        for(let i=0; i< s.length; i++){
            expandFromCenter(i,i);
            expandFromCenter(i,i+1)
        }
                return s.substring(start, start + maxLen);

    }
}
