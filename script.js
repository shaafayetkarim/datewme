const noGifs = [
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWw4bzBlZnA5cTZnaDBzNGg0MnB5anN5NXZzNWxpYnlvMm5wamtqbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/5Gb6pmAu8o0Ba/giphy.gif",
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDZqOWZ4YmZ2cGUxcjc4amhmcTZ1Zm1vc2g1azkyZm56Y3g2OWhvayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fxU6WfJ8eembhmZBC6/giphy.gif",
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnNjb2NmMjAydHZobXA3Ym5uamVyZHBieHI4YWQwc2dhdHVlZXpsdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/QECnTYzLk7ndHvdPtr/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmtobmE2M3VsMzk2eTVibHlsbHVhaXJ0N29mb3lncXFxcGM3dmZtdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/P53TSsopKicrm/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTgxY2xmeTR1dTlqYnF0cHBmNTJ6aTJpaHoyaW15bW12ZzNtbXV0NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4V3RuU0zSq1SC8Hh4x/giphy.gif"
];

let noCount = 0;
let yesScale = 1;

function handleNo() {
    noCount++;
    
    // Update GIF
    const gifIndex = (noCount - 1) % noGifs.length;
    document.getElementById('main-gif').src = noGifs[gifIndex];

    // Move NO button using viewport units for responsiveness
    const btnNo = document.getElementById('btn-no');
    btnNo.style.position = 'fixed';
    
    // Random position between 10% and 80% of viewport to avoid edges
    const randomX = Math.floor(Math.random() * 70) + 10;
    const randomY = Math.floor(Math.random() * 70) + 10;
    
    btnNo.style.left = `${randomX}vw`;
    btnNo.style.top = `${randomY}vh`;
    btnNo.style.transform = 'translate(-50%, -50%)'; // Center on the point
    
    // Make YES button bigger using transform for reliability
    const btnYes = document.getElementById('btn-yes');
    
    if (noCount % 5 === 0) {
        yesScale = 1;
    } else {
        yesScale += 0.8;
    }
    
    btnYes.style.transform = `scale(${yesScale})`;
}

function handleYes() {
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
    const btnNo = document.getElementById('btn-no');
    if(btnNo) btnNo.style.display = 'none';
}
