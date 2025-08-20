const  str="hello world"
const worlds = str.split(" ");

const capitalizeFirstLetter = (worlds) => {

    const capitalizedWorlds = worlds.map(world => {
        const capitalized = world.charAt(0).toUpperCase() + world.slice(1);
        return capitalized;
    });

   return capitalizedWorlds.join(" ");
};

const result = capitalizeFirstLetter(worlds);
console.log(result);