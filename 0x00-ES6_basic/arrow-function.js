export default function getNeighborhoodsList() {
  let sanFranciscoNeighborhoods = ['SOMA', 'Union Square'];
  this.addNeighborhood = (newNNeighborhood) => {sanFranciscoNeighborhoods.push(newNNeighborhood); return sanFranciscoNeighborhoods;};
}
