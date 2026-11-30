class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n, flights, src, dst, k) {
        let prices = new Array(n).fill(Infinity);
        prices[src] = 0;
        for(let i=0; i<=k; i++){
            let temPrices = [...prices]
            for(const [ from,to,price] of flights){
                if(prices[from]===Infinity) continue;
                if(prices[from]+price < temPrices[to]){
                    temPrices[to]=prices[from]+price
                }
            }
            prices = temPrices;
        }
        return prices[dst]===Infinity ? -1 : prices[dst]
    }
}
