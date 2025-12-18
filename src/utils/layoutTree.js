export function calculateGenerations(people) {
    const generations = {};
    const visited = new Set();
  
    const getGeneration = (id) => {
      if (generations[id] !== undefined) {
        return generations[id];
      }
  
      const person = people[id];
      if (!person || person.relations.parents.length === 0) {
        generations[id] = 0;
        return 0;
      }
  
      const parentGenerations = person.relations.parents.map(getGeneration);
      const gen = Math.max(...parentGenerations) + 1;
  
      generations[id] = gen;
      return gen;
    };
  
    Object.keys(people).forEach(getGeneration);
    return generations;
  }
  
  export function generatePositions(people, width) {
    const generations = calculateGenerations(people);
    const rows = {};
  
    // Group people by generation
    Object.keys(generations).forEach((id) => {
      const gen = generations[id];
      if (!rows[gen]) rows[gen] = [];
      rows[gen].push(id);
    });
  
    const positions = {};
    const rowHeight = 140;
  
    Object.keys(rows).forEach((gen) => {
      const row = rows[gen];
      const spacing = width / (row.length + 1);
  
      row.forEach((id, index) => {
        positions[id] = {
          x: spacing * (index + 1),
          y: 100 + gen * rowHeight,
        };
      });
    });
  
    return positions;
  }
  