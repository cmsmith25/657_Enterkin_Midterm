import { useState } from 'react';
import {
    Button,
    StyleSheet,
    TextInput,
    View
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';

export default function AddTaskScreen({ route, navigation}) {
    //gets the setTasks function and current tasks from navigation params
    const {setTasks, tasks} = route.params;

    //state variables for new task
    const [title, setTitle] =useState('');
    const [description, setDescription] =useState('');
    const [date, setDate] = useState(new Date());


    //DropDownPIcker state for the task category
    const [open, setOpen] =useState(false);
    const [category, setCategory] = useState('Home');
    const [items, setItems] =useState([
        {label: 'Home', value: 'Home'},
        {label: 'Work', value: 'Work'}
    ]);

    //fucntion to add a new task
    const addTask = () => {
        console.log('Adding task:', title);

        if(!title || !description) {
            console.log('ERROR: Missing title or description');
            return;
        }

        const newTask= {
            id: Date.now().toString(),
            title,
            description,
            category, 
            image: 'https://via.placeholder.com/100',
            date: date.toLocaleString()
    };

    console.log('New task created:', newTask);

    //updates the task list with a new task
    setTasks(prev => {
        const updated = [...prev, newTask];
        console.log('Updated task list:', updated);
        return updated;
    });

    //goes back to the homescreen after adding task
    navigation.goBack();
};

return(
    <View style={styles.container}>
        <TextInput
            placeholder="Title"
            style={styles.input}
            onChangeText={setTitle}
        />
        <TextInput
            placeholder="Description"
            style={styles.input}
            onChangeText={setDescription}
        />
        
        <DropDownPicker
            open={open}
            value={category}
            items={items}
            setOpen={setOpen}
            setValue={setCategory}
            setItems={setItems}
        />

        <DateTimePicker 
        value={date} 
        onChange={(e, selectedDate) => {
            if (selectedDate) setDate(selectedDate);
        }} />
        <Button title ="Add Task" onPress={addTask} />
    </View>
);
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: 20},

    input: {
        borderWidth: 1, 
        padding: 10, 
        marginVertical: 10
    }
});
