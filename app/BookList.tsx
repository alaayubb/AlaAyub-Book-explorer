import { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';

export default function BookList({ navigation }: any) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    fetch('https://zain-training.vercel.app/api/books')
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setFilteredBooks(data);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    setFilteredBooks(
      books.filter((book: any) =>
        book.title.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, books]);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('BookDetails', { book: item })}
      className="flex-row bg-white m-2 p-2 rounded shadow"
    >
      <Image source={{ uri: item.cover }} className="w-20 h-28 rounded" />
      <View className="ml-4 justify-between">
        <Text className="text-lg font-bold">{item.title}</Text>
        <Text className="text-gray-700">{item.author}</Text>
        <Text className="text-gray-500">{item.genre}</Text>
        <Text className="text-gray-500">{item.year}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-blue-100 p-2">
      <TextInput
        placeholder="Search books..."
        value={search}
        onChangeText={setSearch}
        className="bg-white p-2 rounded mb-2"
      />
      <FlatList
        data={filteredBooks}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}
