var findKthPositive = function(arr, k) {

    let missing = []
    let temp = 1

    for(let i = 0; i < arr.length; i++){

        while(temp < arr[i]){
            missing.push(temp)
            temp++
        }

        temp = arr[i] + 1
    }
    while(missing.length < k){
        missing.push(temp)
        temp++
    }

    return missing[k - 1]
};