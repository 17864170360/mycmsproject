<template>
  <div class="app-container">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2>大屏展示数据管理</h2>
      <p class="text-muted"></p>
    </div>

    <!-- 分区容器：完全独立结构 -->
    <div class="partition-grid">
      <!-- ====================== 分区一 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">档案类型分布</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd1" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData1" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading1" ref="table1" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input1"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number"
                  :disabled="!scope.row.editable" placeholder="数量" min="0" ref="input1"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit1(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete1(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave1"
            :disabled="!tableData1.length || loading1" :loading="loading1">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData1.length === 0 && !loading1" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区二 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">馆藏量</h3>
        </div>
        <div class="table-container">
          <el-table :data="tableData2" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading2" ref="table2" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input2"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input2"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit2(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave2"
            :disabled="!tableData2.length || loading2" :loading="loading2">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData2.length === 0 && !loading2" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区三 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">利用总次数</h3>
     
        </div>
        <div class="table-container">
          <el-table :data="tableData3" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading3" ref="table3" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  @blur="() => handleInputBlur3(scope.row)" ref="input3"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" @blur="() => handleInputBlur3(scope.row)" ref="input3"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit3(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
         
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave3"
            :disabled="!tableData3.length || loading3" :loading="loading3">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData3.length === 0 && !loading3" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区四 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">总存储</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd4" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData4" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading4" ref="table4" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  @blur="() => handleInputBlur4(scope.row)" ref="input4"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" @blur="() => handleInputBlur4(scope.row)" ref="input4"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit4(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete4(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave4"
            :disabled="!tableData4.length || loading4" :loading="loading4">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData4.length === 0 && !loading4" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区五 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">数字化</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd5" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData5" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading5" ref="table5" :row-key="row => row.id">
            <el-table-column prop="name" label="档案类型" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input5"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="总案卷数" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input5"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="itemCount" label="件数" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.itemCount" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input5"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="digitizedCount" label="已数字化件数" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.digitizedCount" size="mini" type="number"
                  :disabled="!scope.row.editable" placeholder="数量" min="0" ref="input5"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="digitizationRate" label="数字化率" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.digitizationRate" size="mini" type="number"
                  :disabled="!scope.row.editable" placeholder="数量" min="0" ref="input5"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit5(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete5(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave5"
            :disabled="!tableData5.length || loading5" :loading="loading5">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData5.length === 0 && !loading5" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区六 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">利用人次/件次</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd6" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData6" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading6" ref="table6" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input6"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input6"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="month" label="月份" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.month" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="月份" min="0" ref="input6"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit6(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete6(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave6"
            :disabled="!tableData6.length || loading6" :loading="loading6">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData6.length === 0 && !loading6" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区七 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">库房上架占比</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd7" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData7" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading7" ref="table7" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input7"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input7"></el-input>
              </template>
            </el-table-column>
     <!--        <el-table-column prop="warehouseCode" label="库房" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.warehouseCode" size="mini" type="number"
                  :disabled="!scope.row.editable" placeholder="数量" min="0" ref="input7"></el-input>
              </template>
            </el-table-column> -->
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit7(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete7(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave7"
            :disabled="!tableData7.length || loading7" :loading="loading7">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData7.length === 0 && !loading7" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区八 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">档案接收统计</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd8" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData8" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading8" ref="table8" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  ref="input8"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input8"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="year" label="年份" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.year" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" ref="input8"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit8(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete8(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave8"
            :disabled="!tableData8.length || loading8" :loading="loading8">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData8.length === 0 && !loading8" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>

      <!-- ====================== 分区九 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">利用目的</h3>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAdd9" class="add-btn">
            新增
          </el-button>
        </div>
        <div class="table-container">
          <el-table :data="tableData9" border stripe :row-class-name="tableRowClassName" fit size="mini"
            :loading="loading9" ref="table9" :row-key="row => row.id">
            <el-table-column prop="name" label="名称" width="calc(50% - 90px)">
              <template slot-scope="scope">
                <el-input v-model="scope.row.name" size="mini" :disabled="!scope.row.editable" placeholder="请输入名称"
                  @blur="() => handleInputBlur9(scope.row)" ref="input9"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="数量" width="90px">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.value" size="mini" type="number" :disabled="!scope.row.editable"
                  placeholder="数量" min="0" @blur="() => handleInputBlur9(scope.row)" ref="input9"></el-input>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-edit" @click="() => handleEdit9(scope.row)"
                  :disabled="scope.row.editable" class="edit-btn">
                  编辑
                </el-button>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="() => handleDelete9(scope.$index)"
                  class="delete-btn">
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave9"
            :disabled="!tableData9.length || loading9" :loading="loading9">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData9.length === 0 && !loading9" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>
      <!-- ====================== 分区十 ====================== -->
      <div class="partition-card">
        <div class="partition-header">
          <h3 class="partition-title">其他信息</h3>

        </div>
        <div class="table-container">
          <el-form :inline="true" :model="formInline" class="demo-form-inline">
            <el-form-item label="系统名称">
              <el-input v-model="formInline.systemName" placeholder="系统名称"></el-input>
            </el-form-item>
            <el-form-item label="跳转链接">
              <el-input v-model="formInline.link" placeholder="系统名称"></el-input>
            </el-form-item>
          </el-form>
        </div>
        <div class="partition-footer">
          <el-button type="success" size="mini" icon="el-icon-save" @click="handleSave10"
            :disabled="!tableData9.length || loading9" :loading="loading9">
            保存分区数据
          </el-button>
        </div>
        <div v-if="tableData9.length === 0 && !loading9" class="empty-state">
          <el-empty description="暂无数据，点击新增或刷新加载"></el-empty>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 引入9个分区独立的查询和保存API
import {
  getPartition1Data, getPartition2Data, getPartition3Data,
  getPartition4Data, getPartition5Data, getPartition6Data,
  getPartition7Data, getPartition8Data, getPartition9Data,
  getPartition10Data, savePartitionData
} from "@/api/system/bigScreen/bigScreen.js";

export default {
  name: 'NinePartitionsTable',
  data() {
    return {
      formInline: {
        systemName: '',
        link: ''
      },
      fileTypeList: [],
      // 9个分区独立数据源
      tableData1: [],
      tableData2: [],
      tableData3: [],
      tableData4: [],
      tableData5: [],
      tableData6: [],
      tableData7: [],
      tableData8: [],
      tableData9: [],
      // 9个分区独立加载状态
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
      loading8: false,
      loading9: false
    };
  },
  methods: {

    // 通用行样式方法
    tableRowClassName({ row }) {
      return row.editable ? 'editable-row' : '';
    },

    // ====================== 分区一 ======================
    /** 分区一：查询数据（无分页参数） */
    getPartition1Data() {
      this.loading1 = true;
      getPartition1Data() // 移除分页参数
        .then(response => {
          this.tableData1 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData1 = [];
        }).finally(() => {
          this.loading1 = false;
        });
    },
    /** 分区一：保存数据（无校验） */
    handleSave1() {
      this.loading1 = true;
      savePartitionData(1, this.tableData1).then(() => {
        this.$message.success('数据保存成功');
        // 重置状态
        this.tableData1 = this.tableData1.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        // 重新查询最新数据
        this.getPartition1Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading1 = false;
      });
    },

    /** 分区一：新增 */
    handleAdd1() {
      this.tableData1.push({
        typeName: "",
        totalCount: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      // 自动聚焦
      this.$nextTick(() => this.focusInput1());
    },

    /** 分区一：编辑 */
    handleEdit1(row) {
      // 关闭所有行编辑状态
      this.tableData1.forEach(item => item.editable = false);
      // 开启当前行编辑
      row.editable = true;
      // 聚焦
      this.$nextTick(() => this.focusCurrentRowInput1(row));
    },

    /** 分区一：删除 */
    handleDelete1(rowIndex) {
      this.$confirm('确定删除分区一这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData1.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },
    // ====================== 分区二 ======================
    /** 分区二：查询数据（无分页参数） */
    getPartition2Data() {
      this.loading2 = true;
      getPartition2Data() // 移除分页参数
        .then(response => {
          this.tableData2 = response.data.map(row => ({
            ...row,
            editable: false,
            isNew: false
          })
          );
        }).catch(error => {
          this.tableData2 = [];
        }).finally(() => {
          this.loading2 = false;
        });
    },

    /** 分区二：保存数据（无校验） */
    handleSave2() {
      this.loading2 = true;
      savePartitionData(2, this.tableData2).then(() => {
        this.$message.success('数据保存成功');
        this.tableData2 = this.tableData2.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition2Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading2 = false;
      });
    },

    handleAdd2() {
      this.tableData2.push({
        name: '',
        value: null,
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput2());
    },

    handleEdit2(row) {
      this.tableData2.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput2(row));
    },

    handleDelete2(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData2.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },
    // ====================== 分区三 ======================
    getPartition3Data() {
      this.loading3 = true;
      getPartition3Data()
        .then(response => {
          this.tableData3 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {

          this.tableData3 = [];
        }).finally(() => {
          this.loading3 = false;
        });
    },

    handleSave3() {
      const submitData = this.tableData3.map(row => ({
        name: row.name?.trim() || '',
        value: row.value || 0,
        isNew: row.isNew
      }));

      this.loading3 = true;
      savePartitionData(3, submitData).then(() => {
        this.$message.success('数据保存成功');
        this.tableData3 = this.tableData3.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition3Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading3 = false;
      });
    },

    handleAdd3() {
      const tempId = 'temp_' + Date.now() + '_3';
      this.tableData3.push({
        id: tempId,
        name: '',
        value: null,
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput3());
    },

    handleEdit3(row) {
      this.tableData3.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput3(row));
    },

    handleDelete3(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData3.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },

    // ====================== 分区四 ======================
    getPartition4Data() {
      this.loading4 = true;
      getPartition4Data()
        .then(response => {
          this.tableData4 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData4 = [];
        }).finally(() => {
          this.loading4 = false;
        });
    },

    handleSave4() {
      const submitData = this.tableData4.map(row => ({
        name: row.name?.trim() || '',
        value: row.value || 0,
        isNew: row.isNew
      }));

      this.loading4 = true;
      savePartitionData(4, submitData).then(() => {
        this.$message.success('数据保存成功');
        this.tableData4 = this.tableData4.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition4Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading4 = false;
      });
    },

    handleAdd4() {
      this.tableData4.push({
        name: '',
        value: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput4());
    },

    handleEdit4(row) {
      this.tableData4.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput4(row));
    },

    handleDelete4(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData4.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },
    // ====================== 分区五 ======================
    getPartition5Data() {
      this.loading5 = true;
      getPartition5Data()
        .then(response => {
          this.tableData5 = response.data.list.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData5 = [];
        }).finally(() => {
          this.loading5 = false;
        });
    },

    handleSave5() {

      this.loading5 = true;
      savePartitionData(5, this.tableData5).then(() => {
        this.$message.success('数据保存成功');
        this.tableData5 = this.tableData5.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition5Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading5 = false;
      });
    },

    handleAdd5() {
      this.tableData5.push({
        name: '',
        value: null,
        itemCount: "",
        digitizedCount: "",
        digitizationRate: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput5());
    },

    handleEdit5(row) {
      this.tableData5.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput5(row));
    },

    handleDelete5(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData5.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },


    // ====================== 分区六 ======================
    getPartition6Data() {
      this.loading6 = true;
      getPartition6Data()
        .then(response => {
          this.tableData6 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData6 = [];
        }).finally(() => {
          this.loading6 = false;
        });
    },

    handleSave6() {

      this.loading6 = true;
      savePartitionData(6, this.tableData6).then(() => {
        this.$message.success('数据保存成功');
        this.tableData6 = this.tableData6.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition6Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading6 = false;
      });
    },

    handleAdd6() {
      this.tableData6.push({
        name: '',
        value: null,
        month: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput6());
    },

    handleEdit6(row) {
      this.tableData6.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput6(row));
    },

    handleDelete6(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData6.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },

    // ====================== 分区七 ======================
    getPartition7Data() {
      this.loading7 = true;
      getPartition7Data()
        .then(response => {
          this.tableData7 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData7 = [];
        }).finally(() => {
          this.loading7 = false;
        });
    },

    handleSave7() {
      this.loading7 = true;
      savePartitionData(7, this.tableData7).then(() => {
        this.$message.success('数据保存成功');
        this.tableData7 = this.tableData7.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition7Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading7 = false;
      });
    },

    handleAdd7() {
      this.tableData7.push({
        name: '',
        value: null,
        warehouseCode: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput7());
    },

    handleEdit7(row) {
      this.tableData7.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput7(row));
    },

    handleDelete7(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData7.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },

    // ====================== 分区八 ======================
    getPartition8Data() {
      this.loading8 = true;
      getPartition8Data()
        .then(response => {
          this.tableData8 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData8 = [];
        }).finally(() => {
          this.loading8 = false;
        });
    },

    handleSave8() {
      const submitData = this.tableData8.map(row => ({
        name: row.name?.trim() || '',
        year: row.year,
        value: row.value || 0,
        isNew: row.isNew
      }));

      this.loading8 = true;
      savePartitionData(8, submitData).then(() => {
        this.$message.success('数据保存成功');
        this.tableData8 = this.tableData8.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition8Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading8 = false;
      });
    },

    handleAdd8() {
      this.tableData8.push({
        name: '',
        value: null,
        year: "",
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput8());
    },

    handleEdit8(row) {
      this.tableData8.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput8(row));
    },

    handleDelete8(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData8.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },
    // ====================== 分区九 ======================
    getPartition9Data() {
      this.loading9 = true;
      getPartition9Data()
        .then(response => {
          this.tableData9 = response.data.seriesData.map(row => ({
            ...row,
            editable: false,
            isNew: false
          }));
        }).catch(error => {
          this.tableData9 = [];
        }).finally(() => {
          this.loading9 = false;
        });
    },

    handleSave9() {
      const submitData = this.tableData9.map(row => ({
        name: row.name?.trim() || '',
        value: row.value || 0,
        isNew: row.isNew
      }));

      this.loading9 = true;
      savePartitionData(9, submitData).then(() => {
        this.$message.success('数据保存成功');
        this.tableData9 = this.tableData9.map(row => ({
          ...row,
          editable: false,
          isNew: false
        }));
        this.getPartition9Data();
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      }).finally(() => {
        this.loading9 = false;
      });
    },

    handleAdd9() {
      this.tableData9.push({
        name: '',
        value: null,
        editable: true,
        isNew: true
      });
      this.$message.success('已添加空白数据行');
      this.$nextTick(() => this.focusInput9());
    },

    handleEdit9(row) {
      this.tableData9.forEach(item => item.editable = false);
      row.editable = true;
      this.$nextTick(() => this.focusCurrentRowInput9(row));
    },

    handleDelete9(rowIndex) {
      this.$confirm('确定删除这条数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        this.tableData9.splice(rowIndex, 1);
        this.$message.success('数据已删除（前端）');
      }).catch(() => {
        this.$message.info('已取消数据删除');
      });
    },
    // ====================== 分区十 ======================
    getPartition10Data() {
      getPartition10Data().then((response) => {
        this.formInline = response.data[0];
      }).catch(error => {
      });
    },
    handleSave10() {
      savePartitionData(10, this.formInline).then(() => {
        this.$message.success('数据保存成功');
      }).catch(error => {
        this.$message.error('数据保存失败：' + error.message);
      });
    }

  },
  mounted() {
    // 页面初始化
    this.getPartition1Data();
    this.getPartition2Data();
    this.getPartition3Data();
    this.getPartition4Data();
    this.getPartition5Data();
    this.getPartition6Data();
    this.getPartition7Data();
    this.getPartition8Data();
    this.getPartition9Data();
    this.getPartition10Data();

  }
};
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  /* padding: 0; */
}

.app-container {
  width: 100%;
  padding: 20px;
  overflow-x: hidden;
}

.page-header {
  margin: 0 0 20px 0;
  padding-bottom: 15px;
  border-bottom: 1px solid #e9e9e9;
}

.page-header h2 {
  font-size: 18px;
  color: #1f2d3d;
}

.page-header p {
  margin-top: 5px;
  color: #86909c;
}

.partition-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
  width: 100%;
}

@media screen and (max-width: 1200px) {
  .partition-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .partition-grid {
    grid-template-columns: 1fr;
  }

  .app-container {
    padding: 10px;
  }
}

.partition-card {
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.1);
  padding: 15px;
  transition: box-shadow 0.3s ease;
  width: 100%;
  min-width: 0;
}

.partition-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.partition-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px dashed #e9e9e9;
}

.partition-title {
  font-size: 16px;
  color: #4e5969;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.add-btn {
  padding: 5px 10px;
}

.el-form--inline .el-form-item {
  display: inline-block;
  /* margin-right: 10px; */
  vertical-align: top;
  margin: 10px;
}

.table-container {
  width: 100%;
  overflow-x: auto;
  overflow-y: auto;
  max-height: 280px;
  -webkit-overflow-scrolling: touch;
}

.el-table {
  width: 100%;
  table-layout: fixed;
  margin-bottom: 10px;
}

.el-table .editable-row {
  background-color: #f5f7fa;
  border: 1px solid #409eff;
}

.el-input__inner {
  width: 100% !important;
}

.edit-btn {
  color: #409eff;
}

.delete-btn {
  color: #f56c6c;
}

.partition-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #e9e9e9;
}

.empty-state {
  padding: 40px 0;
  text-align: center;
  color: #86909c;
}
</style>
