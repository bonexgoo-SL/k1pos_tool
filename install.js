const link=document.querySelector('.btn'), note=document.querySelector('#note');
link.onclick=e=>{e.preventDefault();note.textContent='설치 파일을 준비 중입니다. 배포 담당자에게 SmartLeader용 MSI를 요청하세요.'};
