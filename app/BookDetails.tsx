import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function BookDetails({ route, navigation }: any) {
  const { book } = route.params; // get book from navigation

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Image source={{ uri: book.cover }} className="w-full h-80 rounded mb-4" />
      <Text className="text-2xl font-bold mb-2">{book.title}</Text>
      <Text className="text-lg mb-1">Author: {book.author}</Text>
      <Text className="text-gray-700 mb-1">Genre: {book.genre}</Text>
      <Text className="text-gray-700 mb-1">Year: {book.year}</Text>
      {book.description && (
        <Text className="text-gray-600 mt-2">{book.description}</Text>
      )}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="mt-4 bg-blue-500 p-3 rounded"
      >
        <Text className="text-white text-center font-bold">Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

