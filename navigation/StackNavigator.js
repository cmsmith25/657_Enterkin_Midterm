import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';
import AddTaskScreen from '../screens/AddTaskScreen';


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Tasks" component={HomeScreen} />
            <Stack.Screen name="Details" component={TaskDetailScreen} />
            <Stack.Screen name="Add Task" component={AddTaskScreen} />
        </Stack.Navigator>
    );
}