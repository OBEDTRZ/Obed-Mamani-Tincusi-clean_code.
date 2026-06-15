(() => {


    function isRedFruit(fruit: string): boolean {
    return ['mango', 'mandarina', 'cereza'].includes(fruit);
    }

    function getFruitsByColor(color: string): string[] {

        const fruitsByColor: Record<string, string[]> = {
            orange: ['mango', 'granadilla'],
            yellow: ['papaya', 'maraculla'],
            green: ['melon', 'uvas verdes'],
        };

        const fruits = fruitsByColor[color];

        if (!fruits) {
            throw Error('the color must be: red, yellow, purple');
        }

        return fruits;
    }

    const steps = {
        first: true,
        second: true,
        third: true,
        fourth: true,
    };

    function workingSteps() {

        if (!steps.first) {
            return 'First step broken.';
        }

        if (!steps.second) {
            return 'Second step broken.';
        }

        if (!steps.third) {
            return 'Third step broken.';
        }

        if (!steps.fourth) {
            return 'Fourth step broken.';
        }

        return 'Working properly!';
    }


  
    console.log({ isrOangeFruit: isRedFruit('mango'), fruit: 'mango' }); // true
    console.log({ isyellowFruit: isRedFruit('papaya'), fruit: 'papaya' }); // true


    console.log({ ortangeFruits: getFruitsByColor('orange') }); // ['mango', 'granadilla']
    console.log({ yellowFruits: getFruitsByColor('yellow') }); // ['papaya', 'maracuya']
    console.log({ greenFruits: getFruitsByColor('green') }); // ['melon', 'uvas verdes']
    // console.log({ pinkFruits: getFruitsByColor('pink') }); // Error: the color must be: orange, yellow, green

    // workingSteps
    console.log({ workingSteps: workingSteps() }); // Cambiar los valores de la línea 31 




