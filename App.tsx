import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookList from './app/BookList';
import BookDetails from './app/BookDetails';
import MyList from './app/MyList';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BookList">
        <Stack.Screen name="BookList" component={BookList} options={{ title: 'Books' }} />
        <Stack.Screen name="BookDetails" component={BookDetails} options={{ title: 'Book Details' }} />
        <Stack.Screen name="MyList" component={MyList} options={{ title: 'My To-Read List' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
