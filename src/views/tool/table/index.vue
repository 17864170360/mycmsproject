<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="表名称" prop="tbName">
          <el-select v-model="queryParams.tbName" filterable clearable placeholder="请选择">
            <el-option
              v-for="item in tbOptions"
              :key="item.id"
              :label="item.tbName"
              :value="item.tbName"
            ></el-option>
          </el-select>
      </el-form-item>
      <el-form-item label="所属档案" prop="typeId">
        <el-select v-model="queryParams.typeId" filterable clearable placeholder="请选择">
          <el-option
            v-for="item in searchTypeOptions"
            :key="item.typeId"
            :label="item.typeName"
            :value="item.typeId"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="表描述" prop="tbDesc">
        <el-input
          v-model="queryParams.tbDesc"
          placeholder="请输入表描述"
          clearable
          size="small"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:table:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <!-- <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:table:edit']"
        >修改</el-button> -->
      </el-col>
      <el-col :span="1.5">
        <!-- <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:table:remove']"
        >删除</el-button> -->
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:table:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="tableList" @selection-change="handleSelectionChange">
      <!-- <el-table-column type="selection" width="55" align="center" /> -->
      <el-table-column label="表名称" align="center" prop="tbName" />
      <el-table-column label="所属档案" align="center" prop="typeName" />
      <el-table-column label="表类型" align="center" prop="tbType">
        <template slot-scope="scope">
          <span v-if="scope.row.tbType === '1'">案卷管理表</span>
          <span v-if="scope.row.tbType === '2'">卷内文件表</span>
          <span v-if="scope.row.tbType === '3'">独立文件表</span>
        </template>
      </el-table-column>
      <el-table-column label="表描述" align="center" prop="tbDesc" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{m}:{s}') }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="更新时间" align="center" prop="updateTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updateTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <!-- <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:table:edit']"
          >修改</el-button> -->
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:table:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改动态表管理对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="所属档案" prop="typeId">
          <treeselect
            v-model="form.typeId"
            :options="typeOptions"
            :show-count="true"
            placeholder="请选择"
          />
        </el-form-item>
        <el-form-item label="表名称" prop="tbName">
          <el-input v-model="form.tbName" placeholder="表名称规则：“a-z”、“_”。比如：record_type" />
        </el-form-item>
        <el-form-item label="表类型" prop="tbType">
          <el-radio-group v-model="form.tbType">
            <el-radio :label="1">案卷管理表</el-radio>
            <el-radio :label="2">卷内文件表</el-radio>
            <el-radio :label="3">独立文件表</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="表描述" prop="tbDesc">
          <el-input v-model="form.tbDesc" placeholder="请输入表描述" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listTable,
  getTable,
  addTable,
  updateTable,
  delTable
} from "@/api/tool/table";
import { treeselect, getType, listType } from "@/api/system/type";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "Table",
  components: { Treeselect },
  data() {
    var validTbName = (rule, value, callback) => {
      let reg = /[^a-z_]/g;
      if (reg.test(value)) {
        callback(new Error("表名称规则：“a-z”、“_”。比如：record_type"));
      } else {
        callback();
      }
    };
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 树形分类数据
      typeOptions: undefined,
      // 动态表格数据下拉菜单
      tbOptions: undefined,
      // 动态表管理表格数据
      tableList: [],
      // 档案类型查询树形菜单
      searchTypeOptions: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        tbName: null,
        tbDesc: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        typeId: [
          { required: true, message: "所属档案不能为空", trigger: "change" }
        ],
        tbType: [
          { required: true, message: "表类型不能为空", trigger: "change" }
        ],
        tbName: [
          { required: true, message: "表名称不能为空", trigger: "blur" },
          { validator: validTbName, trigger: "blur" }
        ],
        tbDesc: [
          { required: true, message: "表描述不能为空", trigger: "change" }
        ]
      }
    };
  },
  created() {
    // 获取搜索档案类型数据
    this.getTypeOptions();
    // 获取动态表数据下拉菜单
    this.getTableList();
    // 查询动态表管理列表 
    this.getList();
    // 获取新增文件类型树形菜单结构数据
    this.getTreeselect();
  },
  methods: {
    // 获取搜索档案类型数据
    getTypeOptions() {
      listType({ status: "0", tbFlag: '1', isCreateTb: '1' }).then(response => {
        this.searchTypeOptions = response.data;
      });
    },
    /** 获取动态表数据下拉菜单 */
    getTableList() {
      listTable().then(response => {
        this.tbOptions = response.rows;
      });
    },
    /** 获取新增文件类型树形菜单结构数据，tbFlag:1 建表标识为是，允许在档案类型上建表, isCreateTb:0 未被新建表 */
    getTreeselect() {
      treeselect({ status: "0", tbFlag: '1', isCreateTb: '0'}).then(response => {
        this.typeOptions = response.data;
      });
    },
    /** 查询动态表管理列表 */
    getList() {
      this.loading = true;
      listTable(this.queryParams).then(response => {
        this.tableList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        typeId: null,
        tbName: null,
        tbDesc: null,
        tbType: null,
        userId: null,
        createby: null,
        createTime: null,
        updateby: null,
        updateTime: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加动态表管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getTable(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改动态表管理";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateTable(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addTable(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
              // 重新获取树形菜单数据
              this.getTreeselect();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除编号为"' + ids + '"的数据项？')
        .then(function() {
          return delTable(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "tool/table/export",
        {
          ...this.queryParams
        },
        `table_${new Date().getTime()}.xlsx`
      );
    }
  }
};
</script>
