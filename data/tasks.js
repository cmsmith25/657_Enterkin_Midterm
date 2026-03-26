import laundImage from '../assets/images/laundry.jpg';
import petsImage from '../assets/images/pets.jpg';

//array of starting tasks
export const initialTasks = [
    {
        id: '1',
        title: 'Do Laundry',
        description: 'Wash and dry clothes and towels',
        category: 'Home',
        image: laundImage,
        date: new Date().toLocaleString()
    },

    {
        id: '2',
        title: 'Take care of pets',
        description: 'Feed and water dogs, and take on a walk',
        category: 'Animals',
        image: petsImage,
        date: new Date().toLocaleString()
    }
];