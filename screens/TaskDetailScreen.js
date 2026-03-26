import { Image, StyleSheet, Text, View } from 'react-native';

//shows details of a selected task
export default function TaskDetailScreen({route}) {
    const { task} =route.params;
    console.log('Viewing task details:', task);


    return(
        <View style={styles.container} >
            <Text style={styles.title}>{task.title}</Text>

            <Image source={task.image} style={styles.image} />


            <Text>{task.description}</Text>
            <Text>Category: {task.category}</Text>
            <Text>Date: {task.date}</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: 20 },
    title: {fontSize: 24, fontWeight: 'bold'},
    
    image:{
        width: 100,
        height: 100,
        marginVertical: 10
    }
});
