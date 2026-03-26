import { useState } from 'react';
import {
    FlatList, StyleSheet,
    Text,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//Swipeable lets you swipe items in the list to reveal delete action
import { Swipeable } from 'react-native-gesture-handler';
import { initialTasks } from '../data/tasks';

export default function HomeScreen ({navigation}) {
    //State holds the list of tasks
    const [tasks,setTasks] = useState(initialTasks);

    //Deletes a task by id
    const deleteTask = (id) => {
        console.log('Deleting task with id:', id);

        //functional update to always have latest state
        setTasks((prevTasks) => {
            //Filters task with matching id
            const updatedTasks = prevTasks.filter(task => task.id !== id);
        
        console.log('Updated task list after delete:', updatedTasks);

        return updatedTasks;
    });
};


    //renders the delete button to appear when swiping
    const renderRightActions = (id) => (
        <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => deleteTask(id)} >
                <Text style= {{color: '#fff'}} >Delete</Text>
            </TouchableOpacity>
    );

    return (
        //SafeAreaView prevents content from overlapping with bottom bar on mobile
        <SafeAreaView style= {styles.container}>
            {/*renders scrollable list of tasks */}
            <FlatList
                data={tasks} //array of tasks
                keyExtractor={(item) => item.id}//unique key for each task
                renderItem={({item}) => (
                <Swipeable 
                    renderRightActions={() => renderRightActions(item.id)}
                    >
                    {/*makes item clickable*/}
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Details', {task: item})}
                        >
                            <Text style={styles.title}>{item.title}</Text>
                            <Text> {item.category}</Text>
                        </TouchableOpacity>
                </Swipeable>
            )}
            style={{ backgroundColor: 'transparent'}}//makes the list transparent so background color is visible
        />
        {/*navigates to AddTask screen*/}
        <TouchableOpacity
            style= {styles.addBtn}
            onPress={() => navigation.navigate('Add Task', { setTasks, tasks})}  
            >
                <Text style={{ color: '#fff'}} >+ Add Task</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 10,
        backgroundColor: '#FF8C00'
        },

    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginVertical: 8,
        borderRadius: 10,
        elevation: 3 //makes shadow on Android
    },

    title: { fontSize: 18, fontWeight: 'bold'},

    deleteBtn: {
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        width: 80
    },

    addBtn: {
        backgroundColor: 'blue',
        padding: 15,
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 10
    }
});