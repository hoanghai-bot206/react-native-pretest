
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [noidung, setNoidung] = useState('');
  const [ketqua, setKetqua] = useState('');

  const Luu = () => {
    let text = noidung.trim();

    if (text !== '') {
      setKetqua(text);
    }
  };

  const Xoa = () => {
    setNoidung('');
    setKetqua('');
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>

      <Text style={{ fontSize: 25 }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        placeholder="Nhập nội dung"
        value={noidung}
        onChangeText={setNoidung}
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      />

      <Button title="Lưu" onPress={Luu} />

      <Button title="Xóa" onPress={Xoa} />

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        {ketqua !== ''
          ? 'Nội dung đã lưu: ' + ketqua
          : 'Chưa lưu nội dung'}
      </Text>

    </View>
  );
}
