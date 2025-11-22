const map =new Map();
map.set('IN', 'India');
map.set('US', 'United States');
map.set('FR', 'France');

console.group(map)

 for(const [code, country] of map) {
     console.log(`${code}: ${country}`);
 }
 for (const code of map) {
     console.log(code);
 }
