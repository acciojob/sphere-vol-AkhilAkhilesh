function volume_sphere() {
    //Write your code here
	   e.preventDefault();
    const pi = 3.14;

    let r = document.getElementById('radius');
    let v = document.getElementById('volume');

    let radius = Number(r.value);

    if (isNaN(radius) || radius <= 0) {
        v.value = "NaN";
        return ;
    }

    let volume = (4/3) * pi * Math.pow(radius, 3);
    v.value = volume.toFixed(4);
    return ;
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
