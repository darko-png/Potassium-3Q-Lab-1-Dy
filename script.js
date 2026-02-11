const E = 2.7183;
const R = 8.4611 * 10**-5;

function calculateRateOfGrowth(){
    
    let time = parseFloat(document.getElementById("input-T").value);
    let pop = parseFloat(document.getElementById("input-IP").value);
    let rog = pop*E**(R*time);


    let output = `The Rate of Growth Is ${rog}`;
    document.getElementById("result-rog").innerText = output;
}