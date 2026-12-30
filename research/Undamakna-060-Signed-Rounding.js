const core60=require('./Undamakna-060-Core.js');
function signed60(){const C=core60();let cases=[];for(let n=-9;n<=9;n++){let got=C.round(C.norm([n,2]),[1n,1n],[0n,1n]),expected=Math.floor(n/2+.5);cases.push({numerator:n,denominator:2,got,expected})}return {cases,errors:cases.filter(x=>x.got!==x.expected).length}}
console.log(JSON.stringify(signed60(),null,2));